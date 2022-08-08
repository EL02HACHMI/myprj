import React from 'react'
import styled from 'styled-components';



const Nav = styled.div`
    height: 10vh;
    width: 100vw;
    background: #202020;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
`;

const Left = styled.div`
  flex: 1;
  text-align: center;
  color: red;
  `;

const Logo = styled.h1`
font-size: 30px;
  font-family: sans-serif;
  text-transform: capitalize;
  letter-spacing: 2px;
`;
const Items = styled.div`
  display: flex;
  flex: 2;
  justify-content: center;
`;

const Link = styled.div`
  font-size: 18px;
  font-family: sans-serif;
  margin: 0px 5%;
  &::after{
    content: " ";
    height: 2px;
    display: block;
    background-color: #fefefe;
    width: 0;
    transition: width 300ms ease-in-out;
  }
  &:hover::after{
    width: 100%;
  }
`;
const Navbar = () => {
  return (
    <div>
        <Nav>
            <Left>
                <Logo>Cannon</Logo>
            </Left>

            <Items>
                <Link>Home</Link>
                <Link>About</Link>
                <Link>Services</Link>
                <Link>Contact Us</Link>
            </Items>
        </Nav>
    </div>
  )
}

export default Navbar