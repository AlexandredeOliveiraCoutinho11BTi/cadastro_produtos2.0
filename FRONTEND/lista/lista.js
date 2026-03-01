async function carregarProdutos() {
    try {
        const response = await fetch('http://localhost:3000/products');
        const produtos = await response.json();

        const tabela = document.getElementById('tabela-corpo');
        tabela.innerHTML = '';

        produtos.forEach(produto => {
            const linha = document.createElement('tr');

            linha.innerHTML = `
    <td>${produto.name}</td>
    <td>R$ ${produto.price}</td>
    <td>${produto.category}</td>
    <td>${produto.description}</td>
    <td>
        <button class="edit-button" aria-label="Editar produto" onclick="editProduct(${produto.id})">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
        </button>
    </td>
    <td>
        <button class="delete-button" aria-label="Apagar produto" onclick="deleteProduct(${produto.id})">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
        </button>
    </td>
`;

            tabela.appendChild(linha);
        });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        alert('Não foi possível carregar os produtos.');
    }
}

// Funções de editar e deletar
function editProduct(id) {
    window.location.href = `../Editar Produto/editar.html?id=${id}`;
}

function deleteProduct(id) {
    if (!confirm('Deseja realmente deletar este produto?')) return;

    fetch(`http://localhost:3000/products/${id}`, { method: 'DELETE' })
        .then(res => res.json())
        .then(() => carregarProdutos())
        .catch(err => alert('Erro ao deletar produto'));
}

// Carrega os produtos quando a página abre
carregarProdutos();