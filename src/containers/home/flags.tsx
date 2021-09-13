import { useEffect, useState } from "react";
import styled from "styled-components";
import { Country } from "../types/country";
import { FlagCard } from "./flagCard";
import { fetchCountries } from "./service";

export const HomeFlags = () => {
  const [countries, setCountries] = useState<Country[]>([] as Country[]);

  useEffect(() => {
    fetchCountries().then((res) => setCountries(res));
  }, []);

  return (
    <Grid>
      {countries.map((country, index) => (
        <FlagCard country={country} key={index} />
      ))}
    </Grid>
  );
};

const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 24px;
  padding: 0 24px;
`;
