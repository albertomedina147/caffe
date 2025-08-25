// Amor ❤️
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
  IonTextarea,
  IonButton,
  IonAlert,
  IonList,
  IonCard, IonCardContent
} from '@ionic/react';

export default function Comentarios() {
  const [nuevoComentario, setNuevoComentario] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleEnviarComentario = () => {
    if (nuevoComentario.trim() === '') {
      setAlertMessage('Por favor, escribe tu opinión antes de enviarla ☕');
      setShowAlert(true);
      return;
    }

    console.log('Comentario enviado:', nuevoComentario);

    setAlertMessage('¡Gracias por tu comentario! Valoramos mucho tu opinión ❤️');
    setShowAlert(true);

    // Limpiar área de texto
    setNuevoComentario('');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Opiniones</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>Déjanos tu Opinión</h2>
        <p>Queremos saber qué piensas de <strong>Café Aromas</strong>. ¿Te gustó tu café? ¿El ambiente? ¡Cuéntanos tu experiencia!</p>

        <IonItem className="ion-margin-top">
          <IonLabel position="floating">Tu opinión</IonLabel>
          <IonTextarea
            value={nuevoComentario}
            onIonChange={e => setNuevoComentario(e.detail.value || '')}
            rows={6}
            placeholder="Escribe aquí tu opinión sobre nuestro café..."
          />
        </IonItem>
        <IonButton expand="block" color="tertiary" onClick={handleEnviarComentario} className="ion-margin-top">
          Enviar Opinión
        </IonButton>

        {/* Alerta de confirmación o error */}
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={'Opinión'}
          message={alertMessage}
          buttons={['OK']}
        />

        {/* Aquí podrías listar opiniones si luego se guardan en un estado o base de datos */}
        <IonList className="ion-margin-top">
          <IonCard>
            <IonCardContent>
              <p><strong>María:</strong> El capuchino estaba delicioso y la atención excelente ❤️</p>
            </IonCardContent>
          </IonCard>
          <IonCard>
            <IonCardContent>
              <p><strong>Carlos:</strong> Me encantó el ambiente, perfecto para trabajar con mi laptop ☕</p>
            </IonCardContent>
          </IonCard>
        </IonList>
      </IonContent>
    </IonPage>
  );
}
