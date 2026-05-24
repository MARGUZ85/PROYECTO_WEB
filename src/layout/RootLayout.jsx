import {Outlet} from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function RootLayout() {
    return (
        <>
            <header>
                <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
                    <Container>
                        
                        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                        <Navbar.Collapse id="responsive-navbar-nav">
                    
                            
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

export default RootLayout;