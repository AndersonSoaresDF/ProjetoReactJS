import "./Cadastro.css";

import Label from "./Label.jsx";
import LabelTitle from "./LabelTitle.jsx";
import Button from "./Button.jsx";
import InputText from "./InputText.jsx";
import InputPassword from "./InputPassword.jsx";

function Cadastro() {
  return (
    <div className="login-container">
      <form className="login-form">
        <LabelTitle texto="Cadastro" />

        <div className="form-group">
          <Label texto="Nome Completo:" />
          <InputText placeholder="digite seu nome completo..." />
        </div>

        <div className="form-group">
          <Label texto="CPF:" />
          <InputPassword placeholder="digite seu CPF..." />
        </div>

        <div className="form-group">
          <Label texto="Email:" />
          <InputPassword placeholder="digite seu E-mail..." />
        </div>

        <Button valor="Cadastrar" />
      </form>
    </div>
  );
}

export default Cadastro;