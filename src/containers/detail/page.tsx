import styled from "styled-components";
import { Country } from "../types/country";

type Props = { country: Country };

export const DetailPage = ({ country }: Props) => (
  <Container>
    <FlagImg src={country?.flag} alt={country?.name} />
    <InfoSection>
      <h2>{country?.name}</h2>
      <InfoList>
        <Item>
          <b>Native Name:</b> {country?.name}
        </Item>
        <Item>
          <b>Population:</b> {country?.population}
        </Item>
        <Item>
          <b>Region:</b> {country?.region}
        </Item>
        <Item>
          <b>Sub Region:</b> {country?.subregion}
        </Item>
        <Item>
          <b>Capital:</b> {country?.capital}
        </Item>
        <Item>
          <b>Top Level Domain:</b> {country?.topLevelDomain}
        </Item>
        <Item>
          <b>Currencies:</b> {country?.currencies}
        </Item>
        <Item>
          <b>Languages:</b> {country?.languages}
        </Item>
      </InfoList>
      <Borders>
        <span>
          <b>Border Countries:</b>
        </span>{" "}
        {country?.borders}
      </Borders>
    </InfoSection>
  </Container>
);

const Container = styled.section`
  display: flex;
  padding: 24px;
`;

const FlagImg = styled.img`
  width: 100%;
`;

const InfoSection = styled.article`
  width: 100%;
`;

const InfoList = styled.ul`
  list-style: none;
  padding: 0;
`;

const Item = styled.li`
  padding-bottom: 4px;
`;

const Borders = styled.section`
  padding-bottom: 4px;
`;
