function StatCard({

  title,

  value,

  icon,

  color

}) {
  
  return (

    <div
      className="stat-card"
      style={{
        borderTop: `4px solid ${color}`
      }}
    >

      <div className="stat-header">

        <div className="stat-icon">

          {icon}

        </div>

        <h3>

          {title}

        </h3>

      </div>

      <h1>

        {value}

      </h1>

    </div>

  );

}

export default StatCard;