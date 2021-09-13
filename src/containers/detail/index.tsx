import { useEffect, useState } from "react";
import { useHistory, useParams } from "react-router-dom";
import styled from "styled-components";
import { Country } from "../types/country";
import { DetailPage } from "./page";
import { fetchCountry } from "./service";

export const Detail = () => {
  const { name } = useParams<{ name: string }>();
  const history = useHistory();

  const [country, setCountry] = useState<Country>({} as Country);

  const BackHome = () => history.goBack();

  useEffect(() => {
    fetchCountry(name).then((res) => setCountry(res));
  }, [name]);

  return (
    <Container>
      <BackButton onClick={BackHome}>⬅ Back</BackButton>
      <DetailPage country={country} />
    </Container>
  );
};

const Container = styled.section`
  padding: 24px;
`;

const BackButton = styled.button`
  background-color: hsl(209, 23%, 22%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 4px;
  cursor: pointer;
`;
