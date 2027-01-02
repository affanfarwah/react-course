import React from "react";
import Card from "./components/Card";

const App = () => {
  return (
    <div className="parent">
      <Card user="Aman" age={23} image="https://plus.unsplash.com/premium_photo-1791818145612-4edb219a3a3a?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
      <Card user="Afnan" age={18} image="https://plus.unsplash.com/premium_photo-1725170497304-db3d4a48727a?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    </div>
  );
};

export default App;
