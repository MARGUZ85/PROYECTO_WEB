import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import InputGroup from 'react-bootstrap/InputGroup';

import './Login.css';

import imgItsurCampus from '../assets/itsur.jpg';
import logoItsur from '../assets/LogoItsur.png';

function Login() {
    const [usuario, setUsuario] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const datosLogin = {
            correo: usuario,
            contrasena: password
        };

        try {
            const response = await fetch('https://localhost:7089/api/usuarios/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datosLogin)
            });

            const data = await response.json();

            if (response.ok) {
                console.log('¡Inicio de sesión exitoso!', data);
                alert('¡Bienvenido al sistema!');
            } else {
                console.error('Error devuelto por el servidor:', data);
                
                const mensajeError = data.mensaje || 'Credenciales incorrectas o error en el servidor';
                const detalleTecnico = data.detalles ? `\nDetalles: ${data.detalles}` : '';
                const errorInterno = data.interno ? `\nCausa interna: ${data.interno}` : '';

                alert(`${mensajeError}${detalleTecnico}${errorInterno}`);
            }
        } catch (error) {
            console.error('Error de red al conectar con .NET:', error);
            alert('No se pudo establecer conexión con el servidor. Asegúrate de que Visual Studio esté ejecutando el proyecto.');
        }
    };

    return (
        <Container fluid className="p-0 min-vh-100 d-flex flex-column flex-md-row">
            <Row className="w-100 m-0 min-vh-100">
                <Col
                    md={6}
                    lg={7}
                    className="bg-image p-0 d-none d-md-block min-vh-100"
                    style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.25)), url(${imgItsurCampus})` }}
                >
                </Col>

                <Col md={6} lg={5} className="contenedor-derecho d-flex justify-content-center align-items-center min-vh-100">
                    <div className="login-box p-4 p-sm-5 w-100 animacion-entrada">
                        <div className="header-logos mb-4 d-flex justify-content-center align-items-center">
                            <img
                                src={logoItsur}
                                alt="ITSUR"
                                style={{ width: '100%', maxWidth: '160px', height: 'auto', display: 'block' }}
                            />
                        </div>

                        <h2 className="text-center text-primary-itsur mb-4 fs-3">Control Escolar</h2>

                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3" controlId="formUsuario">
                                <Form.Label className="fw-semibold text-secondary small">Usuario</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text>👤</InputGroup.Text>
                                    <Form.Control
                                        type="email"
                                        placeholder="example@itsur.edu.mx"
                                        value={usuario}
                                        onChange={(e) => setUsuario(e.target.value)}
                                        required
                                    />
                                </InputGroup>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formPassword">
                                <Form.Label className="fw-semibold text-secondary small">Contraseña</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text>🔒</InputGroup.Text>
                                    <Form.Control
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <InputGroup.Text
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{ cursor: 'pointer', userSelect: 'none' }}
                                    >
                                        {showPassword ? "👁️" : "👁️"}
                                    </InputGroup.Text>
                                </InputGroup>
                            </Form.Group>

                            <Form.Group className="mb-4" controlId="formRemember">
                                <Form.Check
                                    type="checkbox"
                                    label="Recordar mi usuario"
                                    className="text-secondary small"
                                />
                            </Form.Group>

                            <Button type="submit" className="w-100 btn-itsur py-2 mb-3 text-uppercase">
                                Ingresar
                            </Button>
                        </Form>

                        <div className="text-center mt-3">
                            <span className="text-muted small">Portal de Acceso Interno</span>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    );
}

export default Login;