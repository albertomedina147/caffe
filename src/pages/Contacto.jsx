import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonAlert,
  IonCard,
  IonCardContent
} from '@ionic/react';

export default function Contacto({ isPedido }) {
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState(isPedido ? 'Me gustaría hacer un pedido de productos de la cafetería.' : '');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [contador, setContador] = useState({ pedidos: 0, mensajes: 0 });

  const handleEnviar = () => {
    if (nombre.trim() === '' || mensaje.trim() === '') {
      setAlertMessage('Por favor, completa todos los campos ☕');
      setShowAlert(true);
      return;
    }

    if (isPedido) {
      setContador(prev => ({ ...prev, pedidos: prev.pedidos + 1 }));
    } else {
      setContador(prev => ({ ...prev, mensajes: prev.mensajes + 1 }));
    }

    setAlertMessage(`¡Gracias ${nombre}! Tu ${isPedido ? 'pedido' : 'mensaje'} ha sido enviado con éxito ❤️`);
    setShowAlert(true);

    // Limpiar el formulario
    setNombre('');
    if (!isPedido) setMensaje('');
  };

  // Estilos internos
  const styles = {
    content: {
      background: 'linear-gradient(135deg, #fceabb, #f8b500)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '1rem'
    },
    card: {
      width: '90%',
      maxWidth: '500px',
      marginTop: '20px',
      padding: '1rem',
      borderRadius: '15px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
      background: '#fff'
    },
    input: {
      transition: '0.3s',
      borderRadius: '10px'
    },
    button: {
      marginTop: '15px',
      background: '#6f2f1b',
      color: '#fff',
      fontWeight: 'bold'
    },
    contador: {
      marginTop: '15px',
      fontWeight: 'bold',
      color: '#3e2723',
      textAlign: 'center'
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color={isPedido ? 'tertiary' : 'primary'}>
          <IonButtons slot="start"><IonMenuButton /></IonButtons>
          <IonTitle>{isPedido ? 'Hacer un Pedido' : 'Contáctanos'}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen style={styles.content}>
        <IonCard style={styles.card}>
          <IonCardContent>
            <p>
              {isPedido
                ? 'Envíanos tus datos y pedido. Nuestro equipo se pondrá en contacto contigo lo más pronto posible ☕'
                : '¿Tienes alguna sugerencia, duda o comentario sobre nuestra cafetería? Escríbenos ❤️'
              }
            </p>

            <IonItem>
              <IonLabel position="floating">Tu Nombre</IonLabel>
              <IonInput
                value={nombre}
                onIonChange={e => setNombre(e.detail.value || '')}
                placeholder="Escribe tu nombre"
                style={styles.input}
              />
            </IonItem>

            <IonItem className="ion-margin-top">
              <IonLabel position="floating">{isPedido ? 'Tu Pedido' : 'Tu Mensaje'}</IonLabel>
              <IonTextarea
                value={mensaje}
                onIonChange={e => setMensaje(e.detail.value || '')}
                rows={isPedido ? 3 : 5}
                placeholder={isPedido ? 'Ej. 2 Capuchinos y 1 Latte para llevar...' : 'Escribe aquí tu comentario o duda...'}
                style={styles.input}
              />
            </IonItem>

            <IonButton expand="block" onClick={handleEnviar} style={styles.button}>
              Enviar
            </IonButton>

            {/* Contador de mensajes y pedidos */}
            <div style={styles.contador}>
              {`Pedidos enviados: ${contador.pedidos} | Mensajes enviados: ${contador.mensajes}`}
            </div>
          </IonCardContent>
        </IonCard>

        {/* Alerta */}
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={'¡Notificación!'}
          message={alertMessage}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
}
