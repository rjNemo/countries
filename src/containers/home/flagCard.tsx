import { Link } from "react-router-dom";
import styled from "styled-components";
import { Country } from "../types/country";

type Props = { country: Country };

export const FlagCard = ({ country }: Props) => (
  <SLink to={`/${country?.name}`}>
    <Card>
      <FlagImg src={country?.flag} alt={country?.name} />
      <Details>
        <h4>{country?.name}</h4>
        <InfoList>
          <Item>
            <b>Population:</b> {country?.population}
          </Item>
          <Item>
            <b>Region:</b> {country?.region}
          </Item>
          <Item>
            <b>Capital:</b> {country?.capital}
          </Item>
        </InfoList>
      </Details>
    </Card>
  </SLink>
);

const SLink = styled(Link)`
  text-decoration: none;
`;

const Card = styled.article`
  background-color: hsl(209, 23%, 22%);
  padding-bottom: 1rem;
  color: white;
`;

const Details = styled.div`
  padding: 0 24px;
`;

const InfoList = styled.ul`
  list-style: none;
  padding: 0;
`;

const Item = styled.li`
  padding-bottom: 4px;
`;

const FlagImg = styled.img`
  width: 100%;
`;
