import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ListaUsuarios from './components/ListaUsuarios';
import PerfilUsuario from './pages/PerfilUsuario';

function App() {
    return (
        <BrowserRouter>
            <div
                style={{
                    padding: '20px',
                    fontFamily: 'sans-serif',
                    maxWidth: '600px',
                    margin: '0 auto',
                }}>
                <Routes>
                    <Route path="/" element={<ListaUsuarios />} />
                    <Route path="/usuarios/:id" element={<PerfilUsuario />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
