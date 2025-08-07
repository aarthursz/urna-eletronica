import React, { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, getDocs, doc, updateDoc, increment } from 'firebase/firestore';
import './Urna.css';

function Urna() {
  const [candidatos, setCandidatos] = useState([]);
  const [numeroVoto, setNumeroVoto] = useState(''); // <<<< VARIÁVEL CORRETA (singular)
  const [candidatoExibido, setCandidatoExibido] = useState(null);
  const [tela, setTela] = useState('urna'); // 'urna', 'fim'

const carregarCandidatos = async () => {
    try {
        const candidatosCollection = collection(db, 'candidatos');
        const candidatosSnapshot = await getDocs(candidatosCollection);
        const candidatosList = candidatosSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        console.log('Candidatos carregados do Firebase:', candidatosList);
        setCandidatos(candidatosList);
    } catch (error) {
        console.error('Erro ao carregar candidatos:', error);
    }
};
  useEffect(() => {
    carregarCandidatos();
  }, []);

useEffect(() => {
    if (numeroVoto.length === 2) {
      console.log('Número digitado:', numeroVoto, 'tipo:', typeof numeroVoto);
      const candidatoEncontrado = candidatos.find(c => {
        console.log('Número do candidato:', c.numero, 'tipo:', typeof c.numero);
        return c.numero.toString() === numeroVoto;
      });
      setCandidatoExibido(candidatoEncontrado);
    } else {
      setCandidatoExibido(null);
    }
}, [numeroVoto, candidatos]);


  const handleVotar = (digito) => {
    if (numeroVoto.length < 2) {
      setNumeroVoto(numeroVoto + digito); // <<<< CORRIGIDO
    }
  };

  const handleCorrige = () => {
    setNumeroVoto('');
    setCandidatoExibido(null);
  };

  const handleConfirma = async () => {
    if (candidatoExibido) {
      const candidatoRef = doc(db, 'candidatos', candidatoExibido.id);
      await updateDoc(candidatoRef, {
        Voto: increment(1)
      });
      setTela('fim');
    }
  };

  return (
    <div className="urna">
      {tela === 'urna' && (
        <div className="tela">
          <div className="painel-candidato">
            {candidatoExibido ? (
              <>
                <img src={candidatoExibido.foto} alt={candidatoExibido.nome} className="foto-candidato" />
                <div className="info-candidato">
                  <h3>{candidatoExibido.nome}</h3>
                  <p>Partido: {candidatoExibido.partido}</p>
                </div>
              </>
            ) : (
              <p>{numeroVoto.length > 0 ? "Candidato não encontrado" : "Digite o número do seu candidato"}</p>
            )}
            <div className="input-voto">
              {numeroVoto.split('').map((digito, index) => (
                <span key={index}>{digito}</span>
              ))}
              {numeroVoto.length < 2 && <span className="piscando">_</span>}
            </div>
          </div>

          <div className="teclado">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(digito => (
              <button key={digito} onClick={() => handleVotar(digito.toString())}>
                {digito}
              </button>
            ))}
            <button className="btn-branco">Branco</button>
            <button className="btn-corrige" onClick={handleCorrige}>Corrigir</button>
            <button className="btn-confirma" onClick={handleConfirma}>Confirmar</button>
          </div>
        </div>
      )}
      {tela === 'fim' && (
        <div className="fim">
          <h2>VOTO CONFIRMADO</h2>
          <p>Obrigado por votar!</p>
        </div>
      )}
    </div>
  );
}

export default Urna;