// Cole entre as aspas o endereço do App da Web do Apps Script (termina em /exec).
window.PAINEL_API = 'https://script.google.com/macros/s/AKfycbyKxyJxJwKjOpDSUbypJKWypJku879lOWWKmF7RWTIMOgnNMRKr39qciG4huEDCQ2vmMg/exec';

// Senhas de acesso ao painel, guardadas como SHA-256 (o texto da senha não fica no arquivo).
// admin: vê e edita tudo · comissao: tudo menos os slides de premiação (Destaques do Ano)
// coordenador: só a aba Apresentação e só os slides em que ele é "Quem preenche".
// Para trocar uma senha, substitua o código pelo SHA-256 da nova senha. Deixe {} para abrir sem senha.
window.PAINEL_SENHAS = {
  admin: '85f29b0583aed44555f6c767558b3de69c64d1f33852e01e67a631f8740c9e0b',
  comissao: '957a2c56b42f26e74e725e53287922df376025df14f873132791ab63cd103874',
  coordenador: '9c931500d9c4697c8bdcc516eef73f3a913167b940634379490dabee1c3e87ac'
};
