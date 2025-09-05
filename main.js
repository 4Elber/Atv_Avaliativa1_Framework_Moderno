window.alert("Meu nome é Elber Lucas Alves");

const { createApp, ref, reactive, onMounted, nextTick } = Vue;

createApp({
  setup() {
    const STORAGE_KEY = 'equipamentos_v1';

    const defaultForm = () => ({ id: '', nome: '', categoria: '', patrimonio: '', status: '' });
    const form = reactive(defaultForm());
    const items = ref([]);
    const editMode = ref(false);
    const editingId = ref(null);
    const filters = reactive({ categoria: '', status: '' });
    const nomeInput = ref(null);

    const load = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        items.value = raw ? JSON.parse(raw) : [];
      } catch (e) {
        console.error('Erro ao carregar localStorage', e);
        items.value = [];
      }
    };

    const saveStorage = () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value));
    };

    const genId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

    const isValid = Vue.computed(() => {
      return form.nome.trim() !== '' && form.categoria.trim() !== '' && form.patrimonio.trim() !== '' && (form.status === 'disponível' || form.status === 'emprestado');
    });

    const addItem = () => {
      if (!isValid.value) return;
      const newItem = {
        id: genId(),
        nome: form.nome,
        categoria: form.categoria,
        patrimonio: form.patrimonio,
        status: form.status
      };
      items.value.push(newItem);
      saveStorage();
      Object.assign(form, defaultForm());
      // focus back to nome input for accessibility/flow
      nextTick(() => nomeInput.value && nomeInput.value.focus());
    };

    const startEdit = (item) => {
      editMode.value = true;
      editingId.value = item.id;
      Object.assign(form, { id: item.id, nome: item.nome, categoria: item.categoria, patrimonio: item.patrimonio, status: item.status });
      nextTick(() => nomeInput.value && nomeInput.value.focus());
    };

    const saveEdit = () => {
      if (!isValid.value) return;
      const idx = items.value.findIndex(i => i.id === editingId.value);
      if (idx === -1) return alert('Item não encontrado para editar.');
      items.value[idx] = { id: editingId.value, nome: form.nome, categoria: form.categoria, patrimonio: form.patrimonio, status: form.status };
      saveStorage();
      cancelEdit();
    };

    const cancelEdit = () => {
      editMode.value = false;
      editingId.value = null;
      Object.assign(form, defaultForm());
      nextTick(() => nomeInput.value && nomeInput.value.focus());
    };

    const removeItem = (item) => {
      const ok = window.confirm(`Confirma remoção do equipamento "${item.nome}" (Patrimônio: ${item.patrimonio})?`);
      if (!ok) return;
      items.value = items.value.filter(i => i.id !== item.id);
      saveStorage();
    };

    const statusClass = (status) => {
      return {
        'status-disponivel': status === 'disponível',
        'status-emprestado': status === 'emprestado'
      };
    };

    const total = Vue.computed(() => items.value.length);
    const totalDisponiveis = Vue.computed(() => items.value.filter(i => i.status === 'disponível').length);
    const totalEmprestados = Vue.computed(() => items.value.filter(i => i.status === 'emprestado').length);

    const filteredList = Vue.computed(() => {
      return items.value.filter(i => {
        const byCategoria = filters.categoria.trim() === '' || i.categoria.toLowerCase().includes(filters.categoria.toLowerCase());
        const byStatus = filters.status === '' || i.status === filters.status;
        return byCategoria && byStatus;
      });
    });

    onMounted(() => {
      load();
      // set focus to nome on first load
      nextTick(() => nomeInput.value && nomeInput.value.focus());
    });

    return {
      form,
      items,
      addItem,
      removeItem,
      startEdit,
      saveEdit,
      cancelEdit,
      editMode,
      isValid,
      statusClass,
      total,
      totalDisponiveis,
      totalEmprestados,
      filters,
      filteredList,
      nomeInput
    };
  }
}).mount('#app');
