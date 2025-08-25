import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonInput,
  IonTextarea,
  IonImg,
  IonAlert,
  IonSelect,
  IonSelectOption
} from '@ionic/react';
import { Camera, CameraResultType } from '@capacitor/camera';
import { useNavigate } from 'react-router-dom';

export default function AgregarLugar({ onAdd }) {
  const navigate = useNavigate();
  const [foto, setFoto] = useState(null);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [contador, setContador] = useState(0);

  // Función para tomar foto - amor ❤️
  const tomarFoto = async () => {
    try {
      const imagen = await Camera.getPhoto({
        resultType: CameraResultType.DataUrl,
        quality: 90,
        allowEditing: false
      });
      setFoto(imagen.dataUrl);
    } catch (error) {
      console.error('Error al tomar foto:', error);
      setAlertMessage('Error al tomar foto ☕');
      setShowAlert(true);
    }
  };

  // Función para guardar el producto/lugar
  const guardar = () => {
    if (!foto || !nombre || !descripcion || !categoria) {
      setAlertMessage('Por favor completa todos los campos y selecciona una categoría ❤️');
      setShowAlert(true);
      return;
    }

    onAdd({
      nombre,
      descripcion,
      categoria,
      foto
    });

    // Limpiar formulario
    setFoto(null);
    setNombre('');
    setDescripcion('');
    setCategoria('');
    setContador(prev => prev + 1);

    setAlertMessage(`Producto "${nombre}" agregado con éxito! Total agregados: ${contador + 1} ✅`);
    setShowAlert(true);

    // Opcional: navegar a lista
    // navigate('/lista');
  };

  // Estilos internos
  const styles = {
    content: {
      background: 'linear-gradient(135deg, #0c0b0aff, #f8b500)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '1rem'
    },
    card: {
      width: '90%',
      maxWidth: '500px',
      padding: '1.5rem',
      borderRadius: '15px',
      boxShadow: '0 10px 25px hsla(85, 95%, 49%, 0.30)',
      background: '#ffffffff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    input: { marginTop: '15px', borderRadius: '10px', padding: '0.5rem' },
    button: { marginTop: '20px', background: '#6f2f1b', color: '#0a0808ff', fontWeight: 'bold' },
    imgPreview: { maxHeight: '200px', margin: '10px 0', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.2)', cursor: 'pointer', transition: 'transform 0.3s' }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Agregar Producto</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen style={styles.content}>
        <div style={styles.card}>
          <IonButton expand="block" color="tertiary" onClick={tomarFoto}>
            📸 Tomar Foto del Producto
          </IonButton>

          {foto && (
            <IonImg
              src={foto}
              style={styles.imgPreview}
              onClick={() => alert('¡Zoom de la imagen simulado!')}
              onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
            />
          )}

          <IonInput
            placeholder="Nombre del producto (Ej. Capuchino, Latte...)"
            value={nombre}
            onIonChange={e => setNombre(e.detail.value)}
            style={styles.input}
          />

          <IonTextarea
            placeholder="Descripción del producto"
            value={descripcion}
            onIonChange={e => setDescripcion(e.detail.value)}
            rows={5}
            style={styles.input}
          />

          <IonSelect
            placeholder="Selecciona categoría"
            value={categoria}
            onIonChange={e => setCategoria(e.detail.value)}
            style={{ ...styles.input, width: '100%' }}
          >
            <IonSelectOption value="bebida">Bebida</IonSelectOption>
            <IonSelectOption value="postre">Postre</IonSelectOption>
            <IonSelectOption value="combo">Combo</IonSelectOption>
          </IonSelect>

          <IonButton expand="block" style={styles.button} onClick={guardar}>
            ✅ Guardar Producto
          </IonButton>
        </div>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Notificación"
          message={alertMessage}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
}
