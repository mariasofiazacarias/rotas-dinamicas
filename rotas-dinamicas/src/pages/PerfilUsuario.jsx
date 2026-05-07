import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function PerfilUsuario() {
    // 1. Extraímos o ID da URL
    const { id } = useParams();

    // 2. Criamos os estados para guardar os dados da API
    const [usuario, setUsuario] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(false);

    // 3. Buscamos o usuário específico na API usando o ID da URL
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((resposta) => {
                // Se a API retornar erro (ex: ID 99 não existe)
                if (!resposta.ok) {
                    throw new Error('Usuário não encontrado');
                }
                return resposta.json();
            })
            .then((dados) => {
                setUsuario(dados);
                setCarregando(false);
            })
            .catch(() => {
                setErro(true);
                setCarregando(false);
            });
    }, [id]); // O useEffect re-executa se o 'id' mudar

    // 4. Telas de carregamento e erro
    if (carregando) return <p>Buscando dados do usuário {id}...</p>;

    if (erro || !usuario) {
        return (
            <div>
                <h2>Usuário não encontrado! 😕</h2>
                <Link to="/">Voltar para a lista</Link>
            </div>
        );
    }

    // 5. Renderização do Perfil
    return (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
            <h1>Perfil de {usuario.name}</h1>
            <p>
                <strong>Username:</strong> @{usuario.username}
            </p>
            <p>
                <strong>Email:</strong> {usuario.email}
            </p>
            <p>
                <strong>Telefone:</strong> {usuario.phone}
            </p>
            <p>
                <strong>Empresa:</strong> {usuario.company.name}
            </p>
            <p>
                <strong>Site:</strong>{' '}
                <a href={`http://${usuario.website}`} target="_blank" rel="noreferrer">
                    {usuario.website}
                </a>
            </p>
            <hr />
            <Link to="/">⬅ Voltar para a lista</Link>
        </div>
    );
}

export default PerfilUsuario;
