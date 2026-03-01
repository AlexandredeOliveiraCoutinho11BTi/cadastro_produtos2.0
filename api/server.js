
import express from 'express'
import cors from 'cors'
import mysql from 'mysql2'

const app = express()

app.use(express.json())
app.use(cors())

const pool = mysql.createPool({
    host: 'benserverplex.ddns.net',
    user: 'alunos',
    password: 'senhaAlunos',
    database: 'web_03mb',
    connectionLimit: 10,
})


app.post('/products', (req, res) => {
    const { name, price, description, category } = req.body
    
    const query = 'INSERT INTO producuts_alexandre (name, price, description, category) VALUES (?, ?, ?, ?)'
    const values = [name, price, description, category]

    pool.query(query, values, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao cadastrar', details: err.message })
        }
        return res.status(201).json({ message: 'Produto cadastrado com sucesso!' })
    })
})


app.get('/products', (req, res) => {
    const query = 'SELECT * FROM producuts_alexandre'

    pool.query(query, (err, results) => {
        if (err) {  
            return res.status(500).json({ error: 'Erro ao listar', details: err.message })
        }
        return res.json(results)
    })
})

app.delete('/products/:id', (req, res) => {
    const id = req.params.id; 

    const query = 'DELETE FROM producuts_alexandre WHERE id = ?';

    pool.query(query, [id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erro ao deletar produto' });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ error: 'Produto não encontrado' });
        }

        return res.json({ message: 'Produto deletado com sucesso!' });
    });
});

app.get('/products/:id', (req, res) => {
    const { id } = req.params

    const query = 'SELECT id, name, price, description, category FROM producuts_alexandre WHERE id = ?'

    pool.query(query, [id], (err, results) => {
        if (err) {
            console.error('Erro ao buscar produto:', err)
            res.status(500).json({ message: 'Erro ao buscar produto', error: err })
            return
        }
        res.status(200).json(results)
    })
})

app.put('/products/:id', (req, res) => {
    const { id } = req.params
    const { name, price, description, category } = req.body

    const query = 'UPDATE producuts_alexandre SET name = ?, price = ?, description = ?, category = ? WHERE id = ?'

    pool.query(query, [name, price, description, category, id], (err) => {
        if (err) {
            console.error('Erro ao atualizar produto:', err)
            res.status(500).json({ message: 'Erro ao atualizar produto', error: err })
            return
        }
        res.status(200).json({ message: 'Produto atualizado com sucesso' })
    })
})


const PORT = 3000
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
}) 