/* ResearchDesk cloud backend bridge. API token is kept in sessionStorage only. */
(() => {
  const API_KEY='researchdesk_api_url', PROJECT_KEY='researchdesk_project_id', TOKEN_KEY='researchdesk_session_token';
  const DEFAULT_API='https://researchdesk-api.allienkhan12345.workers.dev';
  const apiBase=()=> (localStorage.getItem(API_KEY)||DEFAULT_API).replace(/\/+$/,'');
  const token=()=>sessionStorage.getItem(TOKEN_KEY)||'';
  const projectId=()=>localStorage.getItem(PROJECT_KEY)||'default-research-project';
  const el=(tag,attrs={},html='')=>{const n=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));n.innerHTML=html;return n};
  async function request(path,body=null,method=body?'POST':'GET'){
    const headers={'Authorization':'Bearer '+token()};
    if(body)headers['Content-Type']='application/json';
    const r=await fetch(apiBase()+path,{method,headers,body:body?JSON.stringify({...body,projectId:projectId()}):undefined});
    let data={};try{data=await r.json()}catch{}
    if(!r.ok)throw Error(data.error||('API request failed ('+r.status+')'));
    return data;
  }
  function panel(){
    if(document.getElementById('rdCloudPanel'))return;
    const host=document.querySelector('#page-overview .welcome');
    if(!host)return;
    const p=el('div',{id:'rdCloudPanel',class:'panel'},`
      <div class="section-head"><div><h3>Cloud research engine</h3><p>Connect your private ResearchDesk API to search, analyze and draft using Gemini.</p></div><span class="tag">Cloudflare + Gemini</span></div>
      <div class="filter-row"><label>API address<input id="rdApiUrl" value="${DEFAULT_API}" autocomplete="url"></label><label>Project ID<input id="rdProject" value="default-research-project"></label></div>
      <label>Private access token<input id="rdToken" type="password" autocomplete="off" placeholder="Paste your ResearchDesk access token"></label>
      <div class="row-actions"><button class="btn" id="rdConnect">Connect & verify</button><button class="btn secondary" id="rdSync">Sync workspace</button><button class="btn secondary" id="rdDisconnect">Disconnect</button></div>
      <p id="rdStatus" class="muted" role="status">Not connected. Your token is kept only for this browser session.</p>
    `);
    host.insertAdjacentElement('afterend',p);
    document.getElementById('rdApiUrl').value=apiBase();
    document.getElementById('rdProject').value=projectId();
    document.getElementById('rdConnect').onclick=async()=>{
      const raw=document.getElementById('rdToken').value;
      const t=raw.replace(/[\\u200B-\\u200D\\uFEFF\\s]/g,'');
      if(!t)return status('Paste your access token first.');
      if(!/^[0-9a-fA-F]{64}$/.test(t)){status('Token field must contain exactly 64 letters/numbers (hex characters). Clear it and use the Copy token button.');return;}
      localStorage.setItem(API_KEY,document.getElementById('rdApiUrl').value.trim()||DEFAULT_API);
      localStorage.setItem(PROJECT_KEY,document.getElementById('rdProject').value.trim()||'default-research-project');
      sessionStorage.setItem(TOKEN_KEY,t);
      try{const d=await request('/api/projects');status('Connected. '+(d.projects||[]).length+' project(s) available.');document.getElementById('rdToken').value='';}
      catch(e){sessionStorage.removeItem(TOKEN_KEY);status('Connection failed: '+e.message);}
    };
    document.getElementById('rdSync').onclick=sync;
    document.getElementById('rdDisconnect').onclick=()=>{sessionStorage.removeItem(TOKEN_KEY);status('Disconnected.');};
  }
  function status(s){const n=document.getElementById('rdStatus');if(n)n.textContent=s;}
  function requireToken(){if(!token()){throw Error('Connect the cloud research engine from the Overview page first.');}}
  async function sync(){
    try{requireToken();status('Syncing…');const d=await request('/api/projects/data');
      const existing=new Set(state.papers.map(p=>p.apiPaperId).filter(Boolean));
      (d.papers||[]).forEach(p=>{if(existing.has(p.id))return;let authors=[];try{authors=JSON.parse(p.authors_json||'[]')}catch{};state.papers.push(normPaper({id:'cloud-'+p.id,apiPaperId:p.id,title:p.title,authors:authors.join(', ')||'Author details unavailable',year:p.publication_year,journal:p.journal,doi:p.doi,url:p.source_url,abstract:p.abstract,source:p.source||'OpenAlex'}));});
      save();renderLibrary();status('Synced '+(d.papers||[]).length+' papers, '+(d.evidence||[]).length+' evidence entries, '+(d.researchGaps||[]).length+' gap hypotheses and '+(d.drafts||[]).length+' drafts.');toast('Cloud workspace synced');
    }catch(e){status('Sync failed: '+e.message);}
  }
  const oldSearch=window.searchPapers;
  async function cloudSearch(){
    if(!token()){return oldSearch();}
    const q=document.querySelector('#searchQuery').value.trim();if(!q)return toast('Enter a topic first.');
    const btn=document.querySelector('#searchBtn'),meta=document.querySelector('#searchMeta'),results=document.querySelector('#searchResults');
    btn.disabled=true;btn.textContent='Searching cloud…';meta.textContent='Searching OpenAlex and saving records to your cloud project…';
    try{
      const d=await request('/api/papers/search',{query:q,limit:20});
      const arr=(d.papers||[]).map(p=>({...normPaper({title:p.title,authors:(p.authors||[]).join(', '),year:p.year,journal:p.venue,doi:p.doi,url:p.sourceUrl,abstract:p.abstract,source:'OpenAlex'}),apiPaperId:p.id,openAccess:p.openAccess,oaUrl:p.oaUrl}));
      window.rdSearchResults=arr;
      meta.textContent='Saved '+arr.length+' scholarly records to your cloud project. '+d.notice;
      results.innerHTML=arr.length?arr.map((p,i)=>`<article class="paper-card"><div><h3>${esc(p.title)}</h3><p>${esc(p.authors)} · ${esc(p.year)} · ${esc(p.journal)}</p><p>${esc((p.abstract||'No abstract available.').slice(0,350))}</p><span class="tag">OpenAlex · Cloud saved</span>${p.openAccess?'<span class="tag">Open access</span>':''}</div><div class="paper-actions"><button class="mini-btn primary" data-rdsave="${i}">Add to local library</button>${p.oaUrl?'<a class="mini-btn" href="'+esc(p.oaUrl)+'" target="_blank" rel="noopener">PDF / full text</a>':''}</div></article>`).join(''):'<div class="empty-state">No records found. Try broader keywords.</div>';
      results.querySelectorAll('[data-rdsave]').forEach(b=>b.onclick=()=>{const p=window.rdSearchResults[+b.dataset.rdsave];if(!state.papers.some(x=>x.apiPaperId===p.apiPaperId)){state.papers.unshift(p);save();renderLibrary();toast('Added to local library')}else toast('Already in library')});
    }catch(e){meta.textContent='Cloud search failed: '+e.message;}
    finally{btn.disabled=false;btn.textContent='Search papers';}
  }
  function addActions(){
    const gap=document.querySelector('#page-gaps .intro'),toolbar=document.querySelector('#page-writer .writer-toolbar');
    if(gap&&!document.getElementById('rdAnalyze'))gap.append(el('button',{id:'rdAnalyze',class:'btn'},'Analyze collected literature with Gemini'));
    if(toolbar&&!document.getElementById('rdDraft'))toolbar.append(el('button',{id:'rdDraft',class:'btn'},'Generate cloud draft'));
    if(!document.getElementById('rdAnalysisResult'))document.querySelector('#page-gaps .intro')?.insertAdjacentElement('afterend',el('div',{id:'rdAnalysisResult',class:'panel'}));
    document.getElementById('rdAnalyze')?.addEventListener('click',async()=>{
      try{requireToken();status('');const b=document.getElementById('rdAnalyze');b.disabled=true;b.textContent='Analyzing papers…';const d=await request('/api/research/analyze',{});document.getElementById('rdAnalysisResult').innerHTML='<h3>Literature analysis</h3><p>Analyzed '+d.papersAnalyzed+' papers: '+d.fullTextPapers+' full-text and '+d.abstractOnlyPapers+' abstract-only.</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(JSON.stringify(d.analysis,null,2))+'</pre>';toast('Analysis saved to cloud database');}
      catch(e){toast('Analysis failed: '+e.message)}finally{const b=document.getElementById('rdAnalyze');if(b){b.disabled=false;b.textContent='Analyze collected literature with Gemini'}}
    });
    document.getElementById('rdDraft')?.addEventListener('click',async()=>{
      try{requireToken();const b=document.getElementById('rdDraft');b.disabled=true;b.textContent='Drafting…';const d=await request('/api/research/draft',{chapterTitle:document.getElementById('chapterTitle').value||'Literature Review'});document.getElementById('draftText').value=d.content;state.draft=d.content;save();countWords();toast('Cloud draft generated and saved. Verify all citations.');}
      catch(e){toast('Draft failed: '+e.message)}finally{const b=document.getElementById('rdDraft');if(b){b.disabled=false;b.textContent='Generate cloud draft'}}
    });
  }
  async function uploadPdf(file){
    if(!file)return;
    if(!token()){return window.importPDF(file);}
    try{
      if(!window.pdfjsLib)throw Error('PDF reader did not load.');
      pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;let text='';
      for(let i=1;i<=pdf.numPages;i++){const page=await pdf.getPage(i),c=await page.getTextContent();text+='\n[Page '+i+']\n'+c.items.map(x=>x.str).join(' ')+'\n';}
      const local=normPaper({title:file.name.replace(/\.pdf$/i,''),authors:'Please complete author details',source:'Imported PDF',fullText:text,fileName:file.name});
      state.papers.unshift(local);save();renderLibrary();
      const candidates=state.papers.filter(p=>p.apiPaperId);
      if(!candidates.length){toast('PDF saved locally. Search and save its paper record in the cloud, then import/link the PDF again for AI analysis.');return go('library');}
      const options=candidates.map((p,i)=>(i+1)+'. '+p.title).join('\n');
      const n=Number(prompt('Which cloud paper does this PDF belong to? Enter its number:\n'+options));
      const chosen=candidates[n-1];if(!chosen){toast('PDF saved locally only; no cloud paper was selected.');return go('library');}
      const d=await request('/api/papers/fulltext',{paperId:chosen.apiPaperId,text,method:'PDF.js browser extraction',pageCount:pdf.numPages});
      local.apiLinkedTo=chosen.apiPaperId;save();toast('PDF text uploaded ('+d.characters+' characters).');go('library');
    }catch(e){toast('PDF import/upload issue: '+e.message);}
  }
  async function originality(){
    try{requireToken();const text=document.querySelector('#similarityDraft').value.trim();if(!text)return toast('Paste your draft first.');
      const b=document.querySelector('#runSimilarity');b.disabled=true;b.textContent='Reviewing…';
      const d=await request('/api/originality/check',{text,documentName:document.querySelector('#chapterTitle').value||'Draft'});
      document.querySelector('#similarityResults').innerHTML='<h3>Originality and citation audit</h3><p>Compared with '+d.comparisonScope+'. No global similarity percentage is available.</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(JSON.stringify({localPhraseOverlap:d.localPhraseOverlap,analysis:d.analysis},null,2))+'</pre><p class="muted">'+esc(d.notice)+'</p>';
    }catch(e){toast('Review failed: '+e.message)}finally{const b=document.querySelector('#runSimilarity');b.disabled=false;b.textContent='Check overlap with imported papers';}
  }
  document.addEventListener('DOMContentLoaded',()=>{
    panel();addActions();
    document.querySelector('#searchBtn').onclick=cloudSearch;
    document.querySelector('#searchQuery').addEventListener('keydown',e=>{if(e.key==='Enter')cloudSearch()});
    document.querySelector('#pdfInput').onchange=e=>uploadPdf(e.target.files[0]);
    document.querySelector('#runSimilarity').onclick=originality;
    if(token())status('Session token found. Select Connect & verify to validate the connection.');
  });
})();