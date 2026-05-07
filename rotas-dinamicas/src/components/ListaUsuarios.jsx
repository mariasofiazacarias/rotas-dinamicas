import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ListaUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [carregando, setCarregando] = useState(true);

    // Busca a lista de usuários da API assim que o componente é montado
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((resposta) => resposta.json())
            .then((dados) => {
                setUsuarios(dados);
                setCarregando(false);
            });
    }, []);

    if (carregando) {
        return <p>Carregando lista de usuários...</p>;
    }

    return (
        <div>
            <h2>Diretório de Usuários (API)</h2>
            <ul>
                {usuarios.map((usuario) => (
                    <li key={usuario.id} style={{ marginBottom: '10px' }}>
                        {/* O Link passa o ID da API para a rota */}
                        <Link to={`/usuarios/${usuario.id}`}>
                            Ver perfil de <strong>{usuario.name}</strong>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListaUsuarios;
