import { styled } from "styled-components";

const StyledNavbar = styled.nav`
grid-row: 1 ;
grid-column: 1 / -1;
display: flex;
flex-direction: row;
flex-wrap: nowrap;
justify-content: flex-start;
align-items: center;
background-color: #f8f9fa;
padding: 8px 0;
font-size: 1rem;
line-height: 1.5;
color: #fff;
`;

const StyledBrand = styled.a`
display: block;
padding: 5px 0;
margin-right: 1rem;
font-size: 1.25rem;
line-height: 1.5;
color: #000;
white-space: nowrap;
text-decoration: none;
`;

const StyledCollapse = styled.div`
display: flex;
flex-grow: 1;
flex-shrink: 1;
flex-basis: auto;
`;

const StyledNavUl = styled.ul`
display: flex;
flex-direction: row;
padding: 0;
margin: 0;
list-style: none;
`;

const StyledNavLink = styled.a`
display: block;
padding: 0.5rem;
margin: 0;
color: rgba(0, 0, 0, 0.65);
text-decoration: none;
background-color: transparent;
border: 0;
border-radius: 0;
transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out,
  border-color 0.15s ease-in-out;

&.active {
  font-weight: 700;
}
`;

const Logo = styled.img`
display: inline-block;
vertical-align: top;
margin-bottom: 10px;
margin-right: 16px;
margin-left: 8px;
`;


const Navbar = () => {
    return(
    <StyledNavbar className="navbar">
<a href="/"><Logo src="/logo192small.png" width="40"  height="40" alt="" /></a>
  <StyledBrand href="">Spib.no</StyledBrand>

  <StyledCollapse>
    <StyledNavUl>
      <li>
        <StyledNavLink href="/" className="active">Home</StyledNavLink>
      </li>
      <li>
        <StyledNavLink href="infiniteSpitfire">Infinite Spitfire</StyledNavLink>
      </li>
      <li>
        <StyledNavLink href="aboutMe">About Me</StyledNavLink>
      </li>
      <li>
        <StyledNavLink target="_blank" href="https://ko-fi.com/simplesample">Donate</StyledNavLink>
      </li>
    </StyledNavUl>
  </StyledCollapse>
</StyledNavbar>);
}

export default Navbar;