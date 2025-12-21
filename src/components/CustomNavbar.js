import { useState } from "react";
import { NavLink as ReactLinlk } from "react-router-dom";
import { Collapse, DropdownItem, DropdownMenu, DropdownToggle, Nav, Navbar, NavbarBrand, NavbarText, NavbarToggler, NavItem, NavLink, UncontrolledDropdown } from "reactstrap";

const CustomNavbar = () => {
    
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div>
            <Navbar
                color="dark"
                dark
                expand="md"
                fixed="">
                <NavbarBrand tag={ReactLinlk} to="/">MyBlogs</NavbarBrand>
                <NavbarToggler onClick={()=>setIsOpen(!isOpen)} />
                <Collapse  isOpen={isOpen} navbar>
                    <Nav className="me-auto" navbar>
                        <NavItem> 
                            <NavLink tag={ReactLinlk} to="/About" >About</NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink tag={ReactLinlk} to="/login">
                                Login
                            </NavLink>
                        </NavItem>
                         <NavItem>
                            <NavLink tag={ReactLinlk} to="/signup">
                                SignUp
                            </NavLink>
                        </NavItem>
                        <UncontrolledDropdown nav inNavbar>
                            <DropdownToggle nav caret>
                                More
                            </DropdownToggle>
                            <DropdownMenu right>
                                <DropdownItem tag={ReactLinlk} to="/services">Services</DropdownItem>
                                <DropdownItem>Contact Us </DropdownItem>
                                <DropdownItem divider />
                                <DropdownItem>Youtube</DropdownItem>
                            </DropdownMenu>
                        </UncontrolledDropdown>
                    </Nav>
                    <NavbarText>Youtube</NavbarText>
                </Collapse>
            </Navbar>
        </div>



    )
}

export default CustomNavbar;