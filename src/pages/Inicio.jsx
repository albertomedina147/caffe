import { useState } from 'react';
import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonTabs, 
  IonTabBar, 
  IonTabButton, 
  IonLabel, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent, 
  IonButton, 
  IonImg 
} from '@ionic/react';

export default function Inicio() {
  const [tab, setTab] = useState('bienvenida');
  const [favoritos, setFavoritos] = useState([]);
  
  // Lista de cafés destacados
  const cafes = [
    { nombre: 'Capuchino Clásico', img: '/cafecapuchino.webp', descripcion: 'Espresso con partes iguales de leche vaporizada y espuma, cremoso y aromático.' },
    { nombre: 'Latte Vainilla', img: '/cafelatte.webp', descripcion: 'Suave espresso con toque de vainilla y espuma cremosa.' },
    { nombre: 'Espresso Intenso', img: '/cafeespresso.webp', descripcion: 'Café fuerte, concentrado y con aroma profundo.' },
    { nombre: 'Mocca con Chocolate', img: '/cafemocca.webp', descripcion: 'Delicioso café con chocolate, dulce y reconfortante.' }
  ];

  // Función para marcar como favorito
  const toggleFavorito = (nombre) => {
    setFavoritos(prev => 
      prev.includes(nombre) ? prev.filter(c => c !== nombre) : [...prev, nombre]
    );
  };

  // Estilos internos
  const styles = {
    content: {
      background: 'linear-gradient(135deg, #fceabb, #f8b500)',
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
      padding: '1.5rem',
      borderRadius: '15px',
      width: '90%',
      maxWidth: '500px',
      marginBottom: '20px',
      boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
    },
    card: {
      width: '90%',
      maxWidth: '450px',
      borderRadius: '15px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
      overflow: 'hidden',
      marginBottom: '20px',
      transition: 'transform 0.3s, box-shadow 0.3s'
    },
    cardImg: { width: '100%', height: '180px', objectFit: 'cover' },
    cardTitle: { color: '#6f2f1b', fontWeight: 'bold' },
    cardContent: { fontSize: '1rem', color: '#3e2723' },
    button: { marginTop: '8px', background: '#6f2f1b', color: '#fff', fontWeight: 'bold' },
    favoritos: { marginTop: '10px', fontWeight: 'bold', color: '#3e2723', textAlign: 'center' }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="tertiary">
          <IonTitle style={{ color: '#fff', fontWeight: 'bold' }}>Cafetería Amor ☕</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen style={styles.content}>
        {/* Tabs */}
        <IonTabs>
          <IonTabBar slot="top" color="light">
            <IonTabButton tab="bienvenida" onClick={() => setTab('bienvenida')}>
              <IonLabel>Bienvenida</IonLabel>
            </IonTabButton>
            <IonTabButton tab="menu" onClick={() => setTab('menu')}>
              <IonLabel>Menú</IonLabel>
            </IonTabButton>
            <IonTabButton tab="contacto" onClick={() => setTab('contacto')}>
              <IonLabel>Contacto</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>

        {/* Contenido dinámico */}
        {tab === 'bienvenida' && (
          <div style={styles.welcomeBox}>
            <h1>Bienvenido a Café Aromas!</h1>
            <p>Descubre el aroma, sabor y calidez de nuestra cafetería. ☕✨</p>
            <p>Explora nuestras bebidas y promociones mientras disfrutas de un espacio acogedor.</p>
          </div>
        )}

        {tab === 'menu' && (
          <>
            {cafes.map((cafe, index) => (
              <IonCard key={index} style={styles.card}>
                <IonImg src={cafe.img} alt={cafe.nombre} style={styles.cardImg} />
                <IonCardHeader>
                  <IonCardTitle style={styles.cardTitle}>{cafe.nombre}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent style={styles.cardContent}>
                  {cafe.descripcion}
                  <IonButton expand="block" style={styles.button} onClick={() => toggleFavorito(cafe.nombre)}>
                    {favoritos.includes(cafe.nombre) ? '💖 Favorito' : 'Marcar Favorito'}
                  </IonButton>
                </IonCardContent>
              </IonCard>
            ))}
            {favoritos.length > 0 && (
              <div style={styles.favoritos}>
                Tus cafés favoritos: {favoritos.join(', ')}
              </div>
            )}
          </>
        )}

        {tab === 'contacto' && (
          <IonCard style={styles.card}>
            <IonCardHeader>
              <IonCardTitle style={styles.cardTitle}>Contáctanos</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <p>¿Tienes alguna duda o comentario? Escríbenos y te responderemos pronto ❤️</p>
              <IonButton expand="block" style={styles.button} onClick={() => alert('Formulario de contacto simulado 💌')}>
                Enviar Mensaje
              </IonButton>
            </IonCardContent>
          </IonCard>
        )}
      </IonContent>
    </IonPage>
  );
}
