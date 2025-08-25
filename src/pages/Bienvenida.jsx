import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonImg,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonFab, IonFabButton, IonIcon, IonFabList,
  IonAlert,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonButton
} from '@ionic/react';
import { useState } from 'react';
import { add, compass, call, alertCircle } from 'ionicons/icons';
import { useNavigate } from 'react-router-dom';

export default function Bienvenida() {
  const [segmentValue, setSegmentValue] = useState('cafes');
  const [showAlert, setShowAlert] = useState(false);
  const [alertHeader, setAlertHeader] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [cafeIndex, setCafeIndex] = useState(0);
  const [visitas, setVisitas] = useState({ latte: 0, capuchino: 0 });
  const navigate = useNavigate();

  // Lista de cafés para cards
  const cafes = [
    { nombre: 'Capuchino Clásico', descripcion: 'Espresso con partes iguales de leche vaporizada y espuma, cremoso y aromático.', img: '/cafecapuchino.webp' },
    { nombre: 'Latte Vainilla', descripcion: 'Suave espresso con toque de vainilla y espuma cremosa.', img: '/cafelatte.webp' },
    { nombre: 'Espresso Intenso', descripcion: 'Café fuerte, concentrado y con aroma profundo.', img: '/cafeespresso.webp' },
    { nombre: 'Mocca con Chocolate', descripcion: 'Delicioso café con chocolate, dulce y reconfortante.', img: '/cafemocca.webp' }
  ];

  // Navegación
  const navigateToExplora = () => navigate('/tabs/explora');
  const navigateToContacto = () => navigate('/tabs/contacto-tours');

  // Funciones interactivas
  const showAlertMessage = () => {
    setAlertHeader('¡Mensaje!');
    setAlertMessage('Gracias por visitar Café Aromas ☕');
    setShowAlert(true);
  };

  const handleCuestionario = (cafe) => {
    setAlertHeader(`Cuestionario ${cafe}`);
    if (cafe === 'Capuchino Clásico') {
      setAlertMessage('¿Qué diferencia principal tiene un Capuchino respecto al Latte?');
      setVisitas(prev => ({ ...prev, capuchino: prev.capuchino + 1 }));
    } else if (cafe === 'Latte Vainilla') {
      setAlertMessage('¿Qué caracteriza al Café Latte?');
      setVisitas(prev => ({ ...prev, latte: prev.latte + 1 }));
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

  // Estilos únicos
  const styles = {
    content: {
      background: 'linear-gradient(135deg, #f5d0a9, #f8b500)',
      minHeight: '100vh',
      padding: '1rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    welcomeBox: {
      textAlign: 'center',
      color: '#fff',
      background: 'rgba(60, 30, 0, 0.6)',
      padding: '1.2rem',
      borderRadius: '15px',
      width: '90%',
      maxWidth: '500px',
      boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
      marginBottom: '20px',
      animation: 'fadeIn 1.2s ease-in'
    },
    segment: {
      width: '90%',
      maxWidth: '500px',
      marginBottom: '20px'
    },
    card: {
      width: '90%',
      maxWidth: '500px',
      borderRadius: '15px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
      overflow: 'hidden',
      marginBottom: '20px',
      transition: 'transform 0.3s, box-shadow 0.3s'
    },
    cardTitle: {
      fontWeight: 'bold',
      color: '#6f2f1b'
    },
    cardContent: {
      fontSize: '1rem',
      color: '#3e2723'
    },
    cardImg: {
      width: '100%',
      maxHeight: '200px',
      objectFit: 'cover'
    },
    button: {
      marginTop: '8px',
      background: '#6f2f1b',
      color: '#fff',
      fontWeight: 'bold'
    },
    visitas: {
      textAlign: 'center',
      color: '#3e2723',
      marginTop: '10px'
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="tertiary">
          <IonButtons slot="start"><IonMenuButton /></IonButtons>
          <IonTitle style={{ color: '#fff', fontWeight: 'bold' }}>Bienvenida ☕</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen style={styles.content}>
        {/* Bienvenida */}
        <div style={styles.welcomeBox}>
          <h1>¡Bienvenido a Café Aromas!</h1>
          <p>Disfruta de un café único y momentos inolvidables en nuestro espacio cálido y acogedor.</p>
        </div>

        {/* Segmento */}
        <IonSegment value={segmentValue} onIonChange={e => setSegmentValue(e.detail.value || 'cafes')} style={styles.segment}>
          <IonSegmentButton value="cafes"><IonLabel>Nuestros Cafés</IonLabel></IonSegmentButton>
          <IonSegmentButton value="nosotros"><IonLabel>Sobre Nosotros</IonLabel></IonSegmentButton>
        </IonSegment>

        {/* Contenido dinámico */}
        {segmentValue === 'cafes' && (
          <>
            <IonCard style={styles.card}>
              <IonImg src={cafes[cafeIndex].img} alt={cafes[cafeIndex].nombre} style={styles.cardImg} />
              <IonCardHeader>
                <IonCardTitle style={styles.cardTitle}>{cafes[cafeIndex].nombre}</IonCardTitle>
              </IonCardHeader>
              <IonCardContent style={styles.cardContent}>
                {cafes[cafeIndex].descripcion}
                <IonButton expand="block" style={styles.button} onClick={() => handleCuestionario(cafes[cafeIndex].nombre)}>¡Haz el Cuestionario!</IonButton>
                <IonButton expand="block" style={styles.button} onClick={() => handleFavorito(cafes[cafeIndex].nombre)}>Marcar como Favorito 💖</IonButton>
                <IonButton expand="block" style={styles.button} onClick={handleSiguienteCafe}>Siguiente Café ➡️</IonButton>
              </IonCardContent>
            </IonCard>
            <p style={styles.visitas}>Visitas al Latte: {visitas.latte} | Visitas al Capuchino: {visitas.capuchino}</p>
          </>
        )}

        {segmentValue === 'nosotros' && (
          <div style={{ ...styles.welcomeBox, background: 'rgba(80,40,20,0.6)' }}>
            <h3>Sobre Café Aromas</h3>
            <p>Somos una cafetería comprometida con brindar la mejor experiencia en cada visita. Creemos que el café es más que una bebida: es un momento para compartir, trabajar o relajarse.</p>
            <p>Nuestra misión es ofrecer un espacio acogedor y un menú que combine tradición y creatividad.</p>
          </div>
        )}

        {/* Fab flotante */}
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton><IonIcon icon={add} /></IonFabButton>
          <IonFabList side="top">
            <IonFabButton onClick={navigateToExplora}><IonIcon icon={compass} /><IonLabel>Explora</IonLabel></IonFabButton>
            <IonFabButton onClick={navigateToContacto}><IonIcon icon={call} /><IonLabel>Contacto</IonLabel></IonFabButton>
            <IonFabButton onClick={showAlertMessage}><IonIcon icon={alertCircle} /><IonLabel>Mensaje</IonLabel></IonFabButton>
          </IonFabList>
        </IonFab>

        {/* Alert */}
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={alertHeader || '¡Mensaje!'}
          message={alertMessage || 'Gracias por visitar Café Aromas ☕'}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
}
