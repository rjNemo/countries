import styled from "styled-components";

const regions = ["Africa", "America", "Asia", "Europe", "Oceania"];

export const HomeHeader = () => (
  <Container>
    <SearchInput type="text" placeholder="Search for a country…" />
    <RegionSelect defaultValue="default">
      <option value="default" disabled>
        Filter by Region
      </option>
      {regions.map((region) => (
        <option value={region.toLowerCase()} key={region.toLowerCase()}>
          {region}
        </option>
      ))}
    </RegionSelect>
  </Container>
);

const Container = styled.section`
  display: flex;
  justify-content: space-between;
  padding: 24px;
`;

const SearchInput = styled.input`
  background-color: Transparent;
  border: none;
  color: inherit;
  background-color: hsl(209, 23%, 22%);
  padding: 1rem;
  border-radius: 4px;
`;

const RegionSelect = styled.select`
  background-color: Transparent;
  border: none;
  color: inherit;
`;
