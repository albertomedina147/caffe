import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonAlert
} from '@ionic/react';
import { useState } from 'react';

export default function Cafeteria() {
  const [showAlert, setShowAlert] = useState(false);
  const [alertHeader, setAlertHeader] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  // Contador de visitas por café
  const [visitas, setVisitas] = useState({ latte: 0, capuchino: 0 });

  // Lista de cafés para "Siguiente Café"
  const cafes = [
    { nombre: 'Café Latte', descripcion: 'Espresso con abundante leche vaporizada y ligera capa de espuma.', curiosidad: 'Se originó en Italia y es ideal para quienes disfrutan del café suave.' },
    { nombre: 'Capuchino', descripcion: 'Espresso con partes iguales de leche vaporizada y espuma.', curiosidad: 'Su nombre viene del color del hábito de los monjes Capuchinos.' },
    { nombre: 'Mocca', descripcion: 'Café con chocolate, dulce y cremoso.', curiosidad: 'Combina el sabor intenso del espresso con chocolate caliente.' },
    { nombre: 'Americano', descripcion: 'Espresso diluido con agua caliente.', curiosidad: 'Se popularizó durante la Segunda Guerra Mundial.' }
  ];
  const [cafeIndex, setCafeIndex] = useState(0);

  // Funciones principales
  const handleCuestionario = (cafe) => {
    setAlertHeader(`Cuestionario ${cafe}`);
    if (cafe === 'Café Latte') {
      setAlertMessage('¿Qué caracteriza al Café Latte?');
      setVisitas(prev => ({ ...prev, latte: prev.latte + 1 }));
    } else if (cafe === 'Capuchino') {
      setAlertMessage('¿Qué diferencia principal tiene un Capuchino respecto al Latte?');
      setVisitas(prev => ({ ...prev, capuchino: prev.capuchino + 1 }));
    } else {
      setAlertMessage('¡Disfruta aprendiendo sobre este café!');
    }
    setShowAlert(true);
  };

  const handleFavorito = (cafe) => {
    setAlertHeader('¡Café Favorito!');
    setAlertMessage(`Has seleccionado ${cafe} como tu café favorito ☕💖`);
    setShowAlert(true);
  };

  const handleSiguienteCafe = () => {
    setCafeIndex((cafeIndex + 1) % cafes.length);
  };

  // Estilos en línea
  const styles = {
    pageContent: {
      background: 'linear-gradient(to bottom, #fceabb, #f8b500)',
      minHeight: '100vh',
      padding: '1rem'
    },
    title: {
      textAlign: 'center',
      color: '#4b2e0f',
      fontFamily: "'Arial', sans-serif",
      marginBottom: '1.5rem',
      textShadow: '1px 1px 3px rgba(0,0,0,0.3)'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '12px',
      boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
      marginBottom: '20px',
      transition: 'transform 0.3s, box-shadow 0.3s'
    },
    cardTitle: {
      color: '#d2691e',
      fontWeight: 'bold',
      fontSize: '1.3rem'
    },
    cardContent: {
      fontSize: '1rem',
      color: '#3e2723',
      marginBottom: '10px'
    },
    button: {
      background: '#d2691e',
      color: '#fff',
      fontWeight: 'bold',
      marginTop: '10px'
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="tertiary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle style={{ color: '#fff', fontWeight: 'bold' }}>Cafetería Amor 💖</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent style={styles.pageContent}>
        <h2 style={styles.title}>Menú de Cafés</h2>

        {/* Card dinámico del café actual */}
        <IonCard style={styles.card}>
          <IonCardHeader>
            <IonCardTitle style={styles.cardTitle}>{cafes[cafeIndex].nombre}</IonCardTitle>
          </IonCardHeader>
          <IonCardContent style={styles.cardContent}>
            {cafes[cafeIndex].descripcion}
            <p><em>Curiosidad: {cafes[cafeIndex].curiosidad}</em></p>
            <IonButton expand="block" style={styles.button} onClick={() => handleCuestionario(cafes[cafeIndex].nombre)}>
              ¡Haz el Cuestionario!
            </IonButton>
            <IonButton expand="block" style={styles.button} onClick={() => handleFavorito(cafes[cafeIndex].nombre)}>
              Marcar como Favorito 💖
            </IonButton>
            <IonButton expand="block" style={styles.button} onClick={handleSiguienteCafe}>
              Siguiente Café ➡️
            </IonButton>
          </IonCardContent>
        </IonCard>

        {/* Alert para cuestionarios y favoritos */}
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={alertHeader}
          message={alertMessage}
          buttons={[
            {
              text: 'Con mucha leche',
              handler: () => console.log('Respuesta 1 seleccionada: Con mucha leche')
            },
            {
              text: 'Con más espuma',
              handler: () => console.log('Respuesta 2 seleccionada: Con más espuma')
            },
            { text: 'Cerrar', role: 'cancel' }
          ]}
        />

        {/* Contador de visitas */}
        <div style={{ textAlign: 'center', marginTop: '20px', color: '#3e2723' }}>
          <p>Visitas al Café Latte: {visitas.latte}</p>
          <p>Visitas al Capuchino: {visitas.capuchino}</p>
        </div>
      </IonContent>
    </IonPage>
  );
}
