import { useNavigate } from "react-router-dom";
import { Formulario } from "../componentes/Formulario";

export default function FormularioPage() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <Formulario onSuccess={() => navigate("/")} />
    </div>
  );
}