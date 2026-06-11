# 🎬 Guia do Cinéfilo Pro

Um guia web moderno e interativo para cinéfilos buscarem informações sobre filmes e séries. Ele permite pesquisar títulos, ver sinopses, avaliações, gêneros, salvar nos favoritos e descobrir onde assistir em plataformas de streaming no Brasil.

## 🚀 Funcionalidades Principais

- **🔍 Busca Inteligente:** Pesquise filmes ou séries por título com auto-complete rápido.
- **📱 Onde Assistir (JustWatch):** Mostra os provedores de streaming disponíveis no Brasil (Netflix, Prime Video, Disney+, Max, etc.).
- **⭐ Favoritos:** Salve e gerencie seus títulos preferidos utilizando o armazenamento local do navegador (`localStorage`).
- **🗂️ Navegação por Gêneros:** Descubra novas obras filtrando por gênero.
- **⚡ Estado Persistente:** Histórico de navegação inteligente para manter sua posição e termos de busca ao navegar entre páginas.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** HTML5 semântico, CSS3 (com gradientes modernos, efeitos de glassmorphism e animações) e JavaScript moderno (ES6).
- **Integração com APIs:** **TMDb (The Movie Database)** para dados de mídia e listagem de streamings (JustWatch).

## 📦 Como Executar o Projeto Localmente

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/panqueca0076460-collab/guia-do-cinefilo.git
   cd guia-do-cinefilo
   ```

2. **Abrir no navegador:**
   Como este é um projeto 100% frontend (estático), basta abrir o arquivo `index.html` em qualquer navegador!
   *Dica:* Para uma experiência ideal de desenvolvimento, você pode usar uma extensão como "Live Server" no VS Code ou rodar um servidor HTTP simples na pasta:
   ```bash
   # Usando python
   python -m http.server 8000
   ```
   E acessar `http://localhost:8000`.

---

*Desenvolvido como parte do meu portfólio de projetos web.*
