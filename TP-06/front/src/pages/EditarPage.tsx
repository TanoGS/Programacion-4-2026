import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useContext } from "react";
import { ParticipantesContext } from "../context/ParticipantesContext";
import { Formulario } from "../componentes/Formulario";

export default function EditarPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { participantes, setParticipanteAEditar } = useContext(ParticipantesContext);

  useEffect(() => {
    // Buscamos el participante en el estado global comparando IDs
    const participante = participantes.find(p => p.id === Number(id));
    if (participante) {
      setParticipanteAEditar(participante);
    }
  }, [id, participantes, setParticipanteAEditar]);

  return (
    <div className="p-6">
      <Formulario onSuccess={() => navigate("/")} />
    </div>
  );
}