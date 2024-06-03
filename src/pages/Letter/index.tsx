const Letter = () => {
  return (
    <div className="">
      Letter
      <div className="letter-container">
        <div className="header">
          <h1>Personligt Brev</h1>
          <p>Till: Boxt</p>
        </div>
        <div className="body">
          <p>Hej Boxt-teamet,</p>
          <p>
            Jag hoppas detta brev når er i god tid och att ni har en stund att
            läsa igenom det...
          </p>
        </div>
        <div className="signature">
          <p>Med vänliga hälsningar,</p>
          <p>Hannes Linner</p>
        </div>
      </div>
    </div>
  );
};

export default Letter;
