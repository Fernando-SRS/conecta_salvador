const STORAGE_KEY = "conectaSalvadorOportunidades";
const USERS_KEY = "conectaSalvadorUsuarios";
const ACTIVE_PROFILE_KEY = "conectaSalvadorPerfilAtivo";

// O campo keywords reúne competências que serão comparadas com o perfil do candidato.
const initialOpportunities = [
  {id:1,type:"vaga",title:"Assistente Administrativo",company:"Empresa Exemplo",area:"Administração",location:"Comércio - Salvador",modality:"Presencial",description:"Apoio às rotinas administrativas, organização de documentos, planilhas e atendimento.",keywords:"administração, excel, organização, documentos, atendimento, planilhas",experienceKeywords:"rotinas administrativas, escritório",contact:"contato@empresa.com",date:"2026-12-10"},
  {id:2,type:"curso",title:"Introdução à Programação",company:"Instituto Aprender",area:"Tecnologia",location:"Salvador - BA",modality:"Online",description:"Curso introdutório para quem deseja começar na área de tecnologia.",keywords:"programação, lógica, tecnologia, informática",experienceKeywords:"",contact:"cursos@instituto.com",date:"2026-12-09"},
  {id:3,type:"vaga",title:"Auxiliar de Atendimento",company:"Comércio Salvador",area:"Comércio",location:"Centro - Salvador",modality:"Presencial",description:"Atendimento ao cliente, organização do ambiente e suporte à equipe.",keywords:"atendimento, comunicação, vendas, organização, cliente",experienceKeywords:"atendimento ao público, comércio",contact:"rh@comercio.com",date:"2026-12-08"},
  {id:4,type:"vaga",title:"Assistente Financeiro",company:"Grupo Baía",area:"Administração",location:"Pituba - Salvador",modality:"Híbrido",description:"Conciliação bancária, controle de contas a pagar e receber, fluxo de caixa e elaboração de planilhas.",keywords:"financeiro, excel, contas a pagar, contas a receber, conciliação bancária, fluxo de caixa",experienceKeywords:"rotinas financeiras, contas a pagar, conciliação",contact:"selecao@grupobaia.com.br",date:"2026-12-13"},
  {id:5,type:"vaga",title:"Auxiliar de Recursos Humanos",company:"Conecta Serviços",area:"Administração",location:"Brotas - Salvador",modality:"Presencial",description:"Apoio em processos de admissão, organização de documentos, controle de ponto e atendimento aos colaboradores.",keywords:"recursos humanos, rh, departamento pessoal, organização, atendimento, excel",experienceKeywords:"departamento pessoal, recursos humanos",contact:"rh@conectaservicos.com.br",date:"2026-12-12"},
  {id:6,type:"vaga",title:"Desenvolvedor(a) Front-end Júnior",company:"Tech Nordeste",area:"Tecnologia",location:"Salvador - BA",modality:"Remoto",description:"Desenvolvimento de interfaces web e manutenção de páginas utilizando HTML, CSS e JavaScript.",keywords:"html, css, javascript, programação, desenvolvimento web, git",experienceKeywords:"projetos web, desenvolvimento front-end",contact:"talentos@technordeste.com.br",date:"2026-12-12"},
  {id:7,type:"vaga",title:"Vendedor(a) de Loja",company:"Varejo Bahia",area:"Comércio",location:"Shopping da Bahia - Salvador",modality:"Presencial",description:"Atendimento ao cliente, apresentação de produtos, organização da loja e apoio nas metas de vendas.",keywords:"vendas, atendimento, comunicação, negociação, comércio, metas",experienceKeywords:"vendas, varejo, atendimento ao público",contact:"oportunidades@varejobahia.com.br",date:"2026-12-11"},
  {id:8,type:"vaga",title:"Técnico(a) de Enfermagem",company:"Clínica Vida",area:"Saúde",location:"Itaigara - Salvador",modality:"Presencial",description:"Apoio à equipe de enfermagem, acolhimento de pacientes e cuidados assistenciais conforme orientação profissional.",keywords:"enfermagem, saúde, pacientes, cuidados, clínica, acolhimento",experienceKeywords:"rotina hospitalar, clínica, assistência",contact:"curriculos@clinicavida.com.br",date:"2026-12-11"},
  {id:9,type:"vaga",title:"Instrutor(a) de Informática",company:"Centro Aprender",area:"Educação",location:"Liberdade - Salvador",modality:"Presencial",description:"Ministrar aulas básicas de informática, acompanhar alunos e preparar atividades práticas.",keywords:"informática, ensino, educação, comunicação, pacote office, didática",experienceKeywords:"docência, instrutoria, sala de aula",contact:"equipe@centroaprender.com.br",date:"2026-12-10"},
  {id:10,type:"vaga",title:"Auxiliar de Logística",company:"Log Bahia",area:"Serviços",location:"Pirajá - Salvador",modality:"Presencial",description:"Conferência de mercadorias, controle de estoque, separação de pedidos e apoio às entregas.",keywords:"logística, estoque, conferência, organização, entregas, expedição",experienceKeywords:"estoque, almoxarifado, logística",contact:"rh@logbahia.com.br",date:"2026-12-09"},
  {id:11,type:"curso",title:"Excel do Básico ao Intermediário",company:"Escola Profissionaliza",area:"Administração",location:"Salvador - BA",modality:"Online",description:"Aprenda fórmulas, organização de dados, tabelas e recursos úteis para o mercado de trabalho.",keywords:"excel, planilhas, informática, administração, dados",experienceKeywords:"",contact:"matriculas@profissionaliza.com.br",date:"2026-12-08"},
  {id:12,type:"curso",title:"Atendimento ao Cliente e Vendas",company:"Capacita Bahia",area:"Comércio",location:"Salvador - BA",modality:"Presencial",description:"Capacitação em comunicação, experiência do cliente, técnicas de vendas e negociação.",keywords:"atendimento, vendas, comunicação, negociação, comércio",experienceKeywords:"",contact:"cursos@capacitaba.com.br",date:"2026-12-07"}
];

let opportunities = loadOpportunities();
let registerType = "usuario";

const grid = document.getElementById("opportunityGrid");
const backdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const toast = document.getElementById("toast");

function loadOpportunities() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [...initialOpportunities];
    // Mantém publicações do navegador e acrescenta os novos exemplos da versão atual.
    const savedIds = new Set(saved.map(item => Number(item.id)));
    return [...saved, ...initialOpportunities.filter(item => !savedIds.has(item.id))];
  } catch { return [...initialOpportunities]; }
}
function saveOpportunities() { localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities)); }
function showToast(message) {
  toast.textContent = message; toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}
function escapeHTML(value="") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function formatDate(date) {
  if (!date) return "Data não informada";
  const parsed = new Date(date + "T12:00:00");
  return Number.isNaN(parsed.getTime()) ? "Data não informada" : parsed.toLocaleDateString("pt-BR");
}
function getActiveProfile() {
  try { return JSON.parse(localStorage.getItem(ACTIVE_PROFILE_KEY)); }
  catch { return null; }
}
function normalizeText(value = "") {
  return String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function extractKeywords(value = "") {
  const stopWords = new Set(["de","da","do","das","dos","e","com","para","em","na","no","a","o","um","uma","experiencia","conhecimento","basico","intermediario"]);
  return [...new Set(normalizeText(value).split(/[^a-z0-9+#.]+/).filter(word => word.length > 2 && !stopWords.has(word)))];
}
function calculateAffinity(job, profile) {
  if (!profile || job.type !== "vaga") return null;
  const candidateSkills = extractKeywords(`${profile.competencias || ""} ${profile.experiencia || ""}`);
  const jobSkills = extractKeywords(job.keywords || "");
  const jobExperience = extractKeywords(job.experienceKeywords || "");
  const areaMatch = normalizeText(profile.interesse || "") === normalizeText(job.area || "");
  const matchedSkills = jobSkills.filter(skill => candidateSkills.includes(skill));
  const matchedExperience = jobExperience.filter(skill => candidateSkills.includes(skill));
  // Pesos: área 30%, competências 55% e experiência 15%.
  // Se a vaga não informar experiência desejada, os pesos restantes são redistribuídos.
  const areaWeight = 30;
  const skillsWeight = 55;
  const experienceWeight = jobExperience.length ? 15 : 0;
  const totalWeight = areaWeight + skillsWeight + experienceWeight;
  const areaPoints = areaMatch ? areaWeight : 0;
  const skillPoints = jobSkills.length ? (matchedSkills.length / jobSkills.length) * skillsWeight : 0;
  const experiencePoints = jobExperience.length ? (matchedExperience.length / jobExperience.length) * experienceWeight : 0;
  const score = Math.round(((areaPoints + skillPoints + experiencePoints) / totalWeight) * 100);
  return {score, matchedSkills, areaMatch, matchedExperience};
}
function renderOpportunities() {
  const term = document.getElementById("searchInput").value.trim().toLowerCase();
  const type = document.getElementById("typeFilter").value;
  const area = document.getElementById("areaFilter").value;
  const filtered = opportunities.filter(item => {
    const matchesTerm = [item.title,item.company,item.area,item.location].join(" ").toLowerCase().includes(term);
    return matchesTerm && (type === "todos" || item.type === type) && (area === "todas" || item.area === area);
  });
  document.getElementById("statOpportunities").textContent = opportunities.length;
  document.getElementById("resultsCount").textContent = `${filtered.length} oportunidade${filtered.length === 1 ? "" : "s"}`;
  document.getElementById("emptyState").classList.toggle("hidden", filtered.length !== 0);
  grid.classList.toggle("hidden", filtered.length === 0);
  const profile = getActiveProfile();
  grid.innerHTML = filtered.map(item => {
    const affinity = calculateAffinity(item, profile);
    const affinityMarkup = affinity ? `<div class="affinity"><div class="affinity-heading"><span>✦ Afinidade com seu perfil</span><strong>${affinity.score}%</strong></div><div class="affinity-track"><span style="width:${affinity.score}%"></span></div></div>` : (item.type === "vaga" ? `<div class="affinity-prompt">Cadastre seu perfil para ver sua afinidade com esta vaga.</div>` : "");
    return `
    <article class="op-card">
      <div class="op-top"><span class="tag ${item.type === "curso" ? "course" : ""}">${item.type === "curso" ? "Curso" : "Vaga de trabalho"}</span><span class="op-date">${formatDate(item.date)}</span></div>
      <h3>${escapeHTML(item.title)}</h3><div class="op-company">${escapeHTML(item.company)}</div>
      <div class="op-meta"><span>⌖ ${escapeHTML(item.location || "Salvador - BA")}</span><span>◈ ${escapeHTML(item.area)}</span><span>◷ ${escapeHTML(item.modality || "A combinar")}</span></div>
      ${affinityMarkup}
      <div class="op-bottom"><small>Oportunidade em Salvador</small><button class="details-link" data-details="${item.id}">Ver detalhes →</button></div>
    </article>`;
  }).join("");
}
function openModal(title, description, content) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalDescription").textContent = description;
  modalContent.innerHTML = content;
  backdrop.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeModal() { backdrop.classList.add("hidden"); document.body.style.overflow = ""; }
function registrationModal() {
  openModal("Crie sua conta", "Escolha como deseja participar da plataforma.", `
    <div class="switch-row"><button class="active" data-register="usuario">Sou candidato</button><button data-register="empresa">Sou empresa</button></div>
    <form id="registerForm"><div id="registerFields"></div><button class="btn btn-primary form-submit" type="submit">Criar cadastro</button></form>
    <p class="form-note">Demonstração acadêmica: os dados ficam salvos somente neste navegador. Não use informações reais ou sensíveis.</p>`);
  renderRegisterFields();
}
function renderRegisterFields() {
  const container = document.getElementById("registerFields");
  if (!container) return;
  container.innerHTML = registerType === "usuario" ? `
    <div class="form-grid">
      <div class="field full"><label for="regName">Nome completo *</label><input id="regName" name="nome" required placeholder="Seu nome"></div>
      <div class="field"><label for="regEmail">E-mail *</label><input id="regEmail" name="email" type="email" required placeholder="voce@email.com"></div>
      <div class="field"><label for="regPhone">Telefone</label><input id="regPhone" name="telefone" placeholder="(71) 99999-9999"></div>
      <div class="field full"><label for="regInterest">Área de interesse principal</label><select id="regInterest" name="interesse"><option>Administração</option><option>Tecnologia</option><option>Comércio</option><option>Saúde</option><option>Educação</option><option>Serviços</option><option>Outras</option></select></div>
      <div class="field full"><label for="regSkills">Competências e habilidades *</label><textarea id="regSkills" name="competencias" required placeholder="Ex.: Excel, atendimento, organização, vendas, programação..."></textarea></div>
      <div class="field full"><label for="regExperience">Experiências profissionais ou conhecimentos</label><textarea id="regExperience" name="experiencia" placeholder="Ex.: contas a pagar, atendimento ao público, estágio administrativo..."></textarea></div>
      <div class="field full"><label for="regPassword">Senha para demonstração *</label><input id="regPassword" name="senha" type="password" minlength="4" required placeholder="Mínimo de 4 caracteres"></div>
    </div>` : `
    <div class="form-grid">
      <div class="field full"><label for="regName">Nome da empresa *</label><input id="regName" name="nome" required placeholder="Nome da empresa"></div>
      <div class="field"><label for="regEmail">E-mail de contato *</label><input id="regEmail" name="email" type="email" required placeholder="empresa@email.com"></div>
      <div class="field"><label for="regPhone">Telefone</label><input id="regPhone" name="telefone" placeholder="(71) 99999-9999"></div>
      <div class="field full"><label for="regCnpj">CNPJ (opcional)</label><input id="regCnpj" name="cnpj" placeholder="00.000.000/0000-00"></div>
      <div class="field full"><label for="regPassword">Senha para demonstração *</label><input id="regPassword" name="senha" type="password" minlength="4" required placeholder="Mínimo de 4 caracteres"></div>
    </div>`;
}
function postModal() {
  openModal("Publicar oportunidade", "Preencha os dados abaixo para divulgar uma vaga ou um curso.", `
    <form id="postForm"><div class="form-grid">
      <div class="field"><label for="postType">Tipo *</label><select id="postType" name="type"><option value="vaga">Vaga de trabalho</option><option value="curso">Curso</option></select></div>
      <div class="field"><label for="postArea">Área *</label><select id="postArea" name="area"><option>Administração</option><option>Tecnologia</option><option>Comércio</option><option>Saúde</option><option>Educação</option><option>Serviços</option><option>Outras</option></select></div>
      <div class="field full"><label for="postTitle">Título da oportunidade *</label><input id="postTitle" name="title" required placeholder="Ex.: Auxiliar administrativo"></div>
      <div class="field full"><label for="postCompany">Empresa / instituição *</label><input id="postCompany" name="company" required placeholder="Nome de quem está oferecendo"></div>
      <div class="field"><label for="postLocation">Local *</label><input id="postLocation" name="location" required value="Salvador - BA"></div>
      <div class="field"><label for="postModality">Modalidade</label><select id="postModality" name="modality"><option>Presencial</option><option>Online</option><option>Híbrido</option></select></div>
      <div class="field full"><label for="postDescription">Descrição *</label><textarea id="postDescription" name="description" required placeholder="Explique os requisitos, conteúdo ou informações importantes..."></textarea></div>
      <div class="field full"><label for="postKeywords">Competências e palavras-chave da vaga *</label><textarea id="postKeywords" name="keywords" required placeholder="Ex.: Excel, atendimento, organização, contas a pagar..."></textarea></div>
      <div class="field full"><label for="postExperience">Experiência desejada (opcional)</label><input id="postExperience" name="experienceKeywords" placeholder="Ex.: rotinas administrativas, vendas, estoque"></div>
      <div class="field full"><label for="postContact">E-mail ou contato para inscrição *</label><input id="postContact" name="contact" required placeholder="contato@empresa.com"></div>
    </div><button class="btn btn-primary form-submit" type="submit">Publicar oportunidade</button></form>
    <p class="form-note">No protótipo, a publicação aparece imediatamente na página e fica salva no navegador.</p>`);
}
function detailsModal(id) {
  const item = opportunities.find(op => op.id === Number(id));
  if (!item) return;
  const profile = getActiveProfile();
  const affinity = calculateAffinity(item, profile);
  const affinityDetails = affinity ? `<div class="affinity-detail"><b>Compatibilidade: ${affinity.score}%</b><p>${affinity.matchedSkills.length ? `Competências identificadas: ${escapeHTML(affinity.matchedSkills.join(", "))}.` : "Ainda não encontramos competências em comum. Você pode atualizar suas habilidades no cadastro."} ${affinity.areaMatch ? "A área de interesse também combina com esta vaga." : "A área de interesse principal é diferente da vaga."}</p></div>` : "";
  openModal(item.title, `${item.type === "curso" ? "Curso" : "Vaga de trabalho"} • ${item.company}`, `
    <div class="op-meta"><span>⌖ ${escapeHTML(item.location)}</span><span>◈ ${escapeHTML(item.area)}</span><span>◷ ${escapeHTML(item.modality)}</span></div>
    ${affinityDetails}
    <p style="font-size:13px;line-height:1.8;color:#53647b">${escapeHTML(item.description)}</p>
    <div style="background:#f3f7fc;padding:15px;border-radius:9px;margin:18px 0"><b style="font-size:11px;color:#183765">Como se candidatar / inscrever</b><p style="font-size:12px;color:#53647b;margin:7px 0 0">${escapeHTML(item.contact)}</p></div>
    <button class="btn btn-primary form-submit" id="contactCopy">Copiar contato</button>
    <p class="form-note">Entre em contato diretamente com a empresa ou instituição responsável. Verifique as informações antes de enviar seus dados.</p>`);
  document.getElementById("contactCopy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(item.contact); showToast("Contato copiado!"); }
    catch { showToast("Contato: " + item.contact); }
  });
}
document.getElementById("registerBtn").addEventListener("click", () => { registerType = "usuario"; registrationModal(); });
document.getElementById("loginBtn").addEventListener("click", () => openModal("Entrar", "Área demonstrativa de acesso.", `<p style="font-size:13px;color:#61718a;line-height:1.7">O login completo depende de um servidor e de um banco de dados, que não fazem parte desta primeira versão visual. Para apresentar o projeto, utilize os cadastros e publicações demonstrativos.</p><button class="btn btn-primary form-submit" id="goRegister">Criar cadastro</button>`));
document.getElementById("heroCompanyBtn").addEventListener("click", () => { registerType = "empresa"; registrationModal(); });
document.getElementById("ctaCompanyBtn").addEventListener("click", () => { registerType = "empresa"; registrationModal(); });
document.getElementById("postBtn").addEventListener("click", postModal);
document.getElementById("modalClose").addEventListener("click", closeModal);
backdrop.addEventListener("click", event => { if (event.target === backdrop) closeModal(); });
document.getElementById("searchInput").addEventListener("input", renderOpportunities);
document.getElementById("typeFilter").addEventListener("change", renderOpportunities);
document.getElementById("areaFilter").addEventListener("change", renderOpportunities);
document.getElementById("clearFilters").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  document.getElementById("typeFilter").value = "todos";
  document.getElementById("areaFilter").value = "todas";
  renderOpportunities();
});
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-details]");
  if (button) detailsModal(button.dataset.details);
});
modalContent.addEventListener("click", event => {
  const typeButton = event.target.closest("[data-register]");
  if (typeButton) {
    registerType = typeButton.dataset.register;
    modalContent.querySelectorAll("[data-register]").forEach(button => button.classList.toggle("active", button === typeButton));
    renderRegisterFields();
  }
  if (event.target.id === "goRegister") { registerType = "usuario"; registrationModal(); }
});
modalContent.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form).entries());
  // A senha é solicitada apenas para compor a demonstração do formulário; não é armazenada.
  delete data.senha;
  if (form.id === "registerForm") {
    let users = [];
    try { users = JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch {}
    const newUser = {...data, tipo:registerType, criadoEm:new Date().toISOString()};
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    if (registerType === "usuario") {
      // O último candidato cadastrado passa a ser o perfil usado para calcular afinidade.
      localStorage.setItem(ACTIVE_PROFILE_KEY, JSON.stringify(newUser));
    }
    closeModal();
    renderOpportunities();
    showToast(registerType === "usuario" ? "Perfil cadastrado! Afinidades atualizadas." : "Cadastro demonstrativo realizado com sucesso!");
  }
  if (form.id === "postForm") {
    opportunities.unshift({...data, id:Date.now(), date:new Date().toISOString().slice(0,10)});
    saveOpportunities(); renderOpportunities(); closeModal(); showToast("Oportunidade publicada com sucesso!");
    document.getElementById("oportunidades").scrollIntoView({behavior:"smooth"});
  }
});
document.getElementById("menuToggle").addEventListener("click", () => document.querySelector(".nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => document.querySelector(".nav").classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
renderOpportunities();
