# Catálogo de Empréstimo de Equipamentos

Projeto entregue para a Atividade Avaliativa Opcional 01 — Introdução ao Vue.js (CRUD de Equipamentos de Laboratório).
Este repositório contém uma SPA simples em Vue 3 (via CDN) com CRUD.

Arquivos:
- index.html — estrutura principal;
- main.js — lógica Vue (create/read/update/delete, filtros, computed, localStorage).
- styles.css — estilos básicos responsivos.

### Como usar
1. Descompacte o conteúdo e abra `index.html` no navegador.
2. Ao abrir pela primeira vez, verá a mensagem de lista vazia.
3. Preencha o formulário e clique em **Adicionar** para criar um equipamento.
4. Use **Editar** para carregar um item no formulário e **Salvar** para atualizar.
5. Use **Remover** para excluir (há confirmação via window.confirm).
6. Os dados são salvos em localStorage automaticamente.

### Observações e requisitos atendidos
Veja checklist rápido:
- Modelo de dados com id, nome, categoria, patrimonio, status.
- CRUD completo com validação mínima (v-model + bloqueio de envio quando inválido).
- Listagem via v-for e mensagem vazia via v-if/v-else.
- Edição: carrega no formulário e salva o item correto.
- Remoção com confirmação.
- :class ligado ao status para estilo visual.
- Persistência em localStorage em todas as operações.
- Computed properties para contadores e lista filtrada.
- Acessibilidade mínima: labels associados, focus ao entrar em edição, aria-labels.
- Código organizado e comentado.

### Licença
Uso livre para fins acadêmicos.
