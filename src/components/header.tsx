import styled from "styled-components";

export const AppHeader = () => (
  <Header>
    <p>Where in the world?</p>
    <Button>🌙 Dark Mode</Button>
  </Header>
);

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  padding: 0 24px;
  background-color: hsl(209, 23%, 22%);
  font-weight: bold;
`;

const Button = styled.button`
  background-color: Transparent;
  border: none;
  color: inherit;
`;
