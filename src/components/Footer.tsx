
import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  padding: 2rem;
  background-color: ${props => props.theme.colors.lightGray};
  text-align: center;
  color: ${props => props.theme.colors.gray};
`;

const Footer = () => {
  return (
    <FooterContainer>
      <p>© 2025 WorkHub. All rights reserved.</p>
    </FooterContainer>
  );
};

export default Footer;
