export const Card = (
    {
        category = "Category",
        countryName = [],

    }
) => {

const mainCountries = countryName;
const mappedCountries = mainCountries.map(country => <li key={country.id}>{country.name} : <b>{country.rating}</b></li>)
  

return (
        <>

       <h2>{category}</h2>
        <ul>
           {mappedCountries}
        </ul>
        </>
    );
}