const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

if (!productId) {
    alert('ID do produto não encontrado.');
    window.location.href = '../list/index.html';
} else {
    fetchProduct(productId);

    const editForm = document.getElementById('edit-form');
    editForm.addEventListener('submit', (e) => {
        e.preventDefault();
        updateProduct(productId);
    });
}

// BUSCA OS DADOS PARA PREENCHER O FORMULÁRIO
async function fetchProduct(id) {
    try {
        const response = await fetch(`http://localhost:3000/products/${id}`);
        const product = await response.json();

        // Agora que o backend envia results[0], isso aqui funciona:
        document.getElementById('name').value = product.name || '';
        document.getElementById('price').value = product.price || '';
        document.getElementById('category').value = product.category || '';
        document.getElementById('description').value = product.description || '';
    } catch (error) {
        console.error('Erro ao carregar produto:', error);
    }
}

// SALVA AS ALTERAÇÕES
async function updateProduct(id) {
    const submitBtn = document.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Salvando...';

    // Pegamos apenas os valores dos campos
    const productData = {
        name: document.getElementById('name').value,
        price: document.getElementById('price').value,
        category: document.getElementById('category').value,
        description: document.getElementById('description').value
    };

    try {
        const response = await fetch(`http://localhost:3000/products/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });

        if (response.ok) {
            alert('Produto editado com sucesso!');
            window.location.href = '../index.html'; // Volta para a inicial
        } else {
            alert('Erro ao salvar alterações.');
        }
    } catch (error) {
        console.error('Erro de conexão:', error);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Salvar Alterações';
    }
}