import {
  Banner,
  InfoSection,
  LatestNews,
  PrincipalSection,
  StatisticsSection,
  Table,
} from "../components";

const Home = () => {
  return (
    <div>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="../assets/logo.svg" type="image/svg+xml" />
      </head>

      <Banner
        path={{
          btn: true,
        }}
        navPath={true}
        subPath={true}
      />

      <LatestNews />
      <Table />
      <InfoSection />
      <StatisticsSection />
      <PrincipalSection />
    </div>
  );
};

export default Home;
