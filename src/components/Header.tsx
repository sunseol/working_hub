
import React, { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 1rem 2rem;
  background: rgba(17, 24, 39, 0.8);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  padding-bottom: 5px;
  color: ${props => props.theme.colors.text};

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background-color: ${props => props.theme.colors.primary};
    transition: width 0.3s ease;
  }

  &:hover::after, &.active::after {
    width: 100%;
  }
`;

const MobileIcon = styled.div`
  display: none;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: block;
    font-size: 1.8rem;
    cursor: pointer;
    color: ${props => props.theme.colors.text};
  }
`;

const MobileNav = styled.div<{ isOpen: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  background: ${props => props.theme.colors.background};
  position: fixed;
  top: 0;
  left: ${props => (props.isOpen ? '0' : '-100%')};
  width: 100%;
  height: 100vh;
  transition: left 0.3s ease-in-out;
`;

const MobileNavLink = styled(NavLink)`
  font-size: 2rem;
`;

const navItems = [
  { to: 'features', label: '기능 소개' },
  { to: 'reviews', label: '고객 후기' },
  { to: 'pricing', label: '요금안내' },
  { to: 'faq', label: '자주 묻는 질문' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <HeaderContainer>
        <Logo to="hero" smooth={true} duration={500} onClick={closeMenu}>WorkHub</Logo>
        <Nav>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              activeClass="active"
            >
              {item.label}
            </NavLink>
          ))}
        </Nav>
        <MobileIcon onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </MobileIcon>
      </HeaderContainer>
      <MobileNav isOpen={isOpen}>
        {navItems.map(item => (
          <MobileNavLink
            key={item.to}
            to={item.to}
            smooth={true}
            duration={500}
            spy={true}
            offset={-80}
            activeClass="active"
            onClick={closeMenu}
          >
            {item.label}
          </MobileNavLink>
        ))}
      </MobileNav>
    </>
  );
};

export default Header;
