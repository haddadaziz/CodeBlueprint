// Ce que notre application attend
interface Meteo {
  getCelsius(ville: string): number;
}

// Une bibliothèque externe qu'on ne peut pas modifier
class ServiceAmericain {
  fetchFahrenheit(city: string): number {
    return city === "Safi" ? 68 : 50;
  }
}

// L'adaptateur fait le lien entre les deux
class MeteoAdapter implements Meteo {
  constructor(private service: ServiceAmericain) {}

  getCelsius(ville: string): number {
    const fahrenheit = this.service.fetchFahrenheit(ville);
    return Math.round(((fahrenheit - 32) * 5) / 9);
  }
}

function afficherMeteo(meteo: Meteo, ville: string) {
  console.log(`Il fait ${meteo.getCelsius(ville)} °C à ${ville}`);
}

afficherMeteo(new MeteoAdapter(new ServiceAmericain()), "Safi");
// Il fait 20 °C à Safi
