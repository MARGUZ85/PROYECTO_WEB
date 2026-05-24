import {Outlet} from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function RootLayoutPrivate() {
    const navigate =useNavigate();
    return (
        <>
            <header>
                <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
                    <Container>
                        <Navbar.Brand href="/home">Empresa</Navbar.Brand>
                        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                        <Navbar.Collapse id="responsive-navbar-nav">
                            <Nav className="me-auto">
                                <Nav.Link href="/home">Inicio</Nav.Link>
                                <NavDropdown title="Catálogos" id="collapsible-nav-dropdown">
                                    <NavDropdown.Item href="/personas">Personas</NavDropdown.Item>
                                    <NavDropdown.Item href="/otraruta">
                                        Otro Catálogo
                                    </NavDropdown.Item>
                                </NavDropdown>
                            </Nav>
                            <Form className="d-flex">
                                <Button variant="outline-danger">Cerrar Sesión</Button>
                            </Form>
                        </Navbar.Collapse>
                    </Container>
                </Navbar>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>© 2024 Mi Aplicación</p>
            </footer>
        </>
    );
}

export default RootLayoutPrivate;