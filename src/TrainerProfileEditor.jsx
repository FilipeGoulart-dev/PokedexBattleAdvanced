import { useId, useState } from 'react';
import { Check, Save } from 'lucide-react';
import {
  trainerAvatars,
  trainerAvatarPath,
  cleanTrainerName,
  resolveTrainerProfile,
  TRAINER_NAME_LIMIT,
} from './trainerProfile.js';

export default function TrainerProfileEditor({ profile, onSave, onCancel }) {
  const [name, setName] = useState(profile.name);
  const [avatarId, setAvatarId] = useState(profile.avatar.id);
  const [error, setError] = useState('');
  const uid = useId();
  const preview = resolveTrainerProfile(name, avatarId);

  function save(event) {
    event.preventDefault();
    const cleanName = cleanTrainerName(name);
    if (!cleanName) {
      setError('Digite um nome para o seu treinador.');
      event.currentTarget.elements.trainerName.focus();
      return;
    }
    onSave(cleanName, preview.avatar.id);
  }

  return (
    <form className="trainer-editor" onSubmit={save} noValidate>
      <div className="eyebrow">A SUA JORNADA, DO SEU JEITO</div>
      <h2>Seu treinador</h2>
      <p className="subtle">Escolha como você aparece no PokéAtlas.</p>
      <div className="trainer-preview">
        <span className="trainer-preview-sprite">
          <img src={trainerAvatarPath(preview.avatar)} alt={`Avatar: ${preview.avatar.name}`} />
        </span>
        <span>
          <small>PRÉVIA DO PERFIL</small>
          <strong>Olá, {preview.name}!</strong>
          <span>A aventura é sua.</span>
        </span>
      </div>
      <label className="trainer-name-label" htmlFor={`${uid}-name`}>
        Nome do treinador{' '}
        <small>
          {name.length}/{TRAINER_NAME_LIMIT}
        </small>
      </label>
      <input
        className="trainer-name-input"
        id={`${uid}-name`}
        name="trainerName"
        value={name}
        onChange={(event) => {
          setName(event.target.value);
          setError('');
        }}
        maxLength={TRAINER_NAME_LIMIT}
        autoComplete="nickname"
        spellCheck={false}
        aria-invalid={!!error}
        aria-describedby={`${uid}-hint${error ? ` ${uid}-error` : ''}`}
        required
      />
      <p id={`${uid}-hint`} className="trainer-name-hint">
        Até {TRAINER_NAME_LIMIT} caracteres. Acentos são bem-vindos.
      </p>
      {error && (
        <p id={`${uid}-error`} role="alert" className="trainer-name-error">
          {error}
        </p>
      )}
      <fieldset className="trainer-avatar-fieldset">
        <legend>Escolha seu avatar</legend>
        <p className="subtle">
          Sprites originais de FireRed/LeafGreen, a base visual deste projeto.
        </p>
        <div className="trainer-avatar-grid">
          {trainerAvatars.map((avatar) => (
            <label
              className={`trainer-avatar-option ${avatarId === avatar.id ? 'selected' : ''}`}
              key={avatar.id}
            >
              <input
                type="radio"
                name="trainerAvatar"
                value={avatar.id}
                checked={avatarId === avatar.id}
                onChange={() => setAvatarId(avatar.id)}
              />
              <span className="trainer-avatar-tile">
                <img src={trainerAvatarPath(avatar)} alt="" loading="lazy" />
                <span>{avatar.name}</span>
                {avatarId === avatar.id && (
                  <Check size={13} className="trainer-avatar-check" aria-hidden="true" />
                )}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="trainer-storage-note">
        Nome e avatar ficam salvos apenas neste navegador. Nenhuma conta é criada.
      </p>
      <div className="trainer-editor-actions">
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="primary-button">
          <Save size={15} /> Salvar perfil
        </button>
      </div>
    </form>
  );
}
