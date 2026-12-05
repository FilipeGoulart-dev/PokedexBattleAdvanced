import { useState } from 'react';
import { MapPin, Info, ExternalLink, Sun, Moon, Clock } from 'lucide-react';
import wiki from './data/pba-locations.js';
import {
  wikiPokemonUrl,
  filterWikiEncounters,
  formatChance,
  formatSourceDate,
  periodLabels,
} from './locations';

function EncounterRow({ encounter }) {
  const { location, min, max, chance, period } = encounter;
  const PeriodIcon = period === 'dia' ? Sun : period === 'noite' ? Moon : Clock;
  return (
    <article className="wiki-encounter">
      <div className="wiki-encounter-name">
        <span className="wiki-pin">
          <MapPin size={15} />
        </span>
        <strong>{location}</strong>
      </div>
      <span className="wiki-level" aria-label={`Nível ${min}${min !== max ? ` a ${max}` : ''}`}>
        Nv. {min}
        {min !== max ? `–${max}` : ''}
      </span>
      <span className="wiki-chance" aria-label={`Chance: ${formatChance(chance)}`}>
        {formatChance(chance)}
      </span>
      <span
        className={`wiki-period period-${period}`}
        aria-label={`Horário: ${periodLabels[period]}`}
      >
        <PeriodIcon size={12} />
        {periodLabels[period]}
      </span>
    </article>
  );
}

export default function PokemonLocations({ p }) {
  const [period, setPeriod] = useState('all');
  const entry = wiki.species[p.id];
  const encounters = entry?.encounters || [];
  const filtered = filterWikiEncounters(encounters, period);
  const sourceUrl = wikiPokemonUrl(p);
  return (
    <section className="pokemon-locations" aria-label="Localizações do Pokémon">
      <div className="location-filter">
        <h3>Locais de captura</h3>
        {encounters.length > 0 && (
          <select
            aria-label="Período do encontro"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="all">Todos os horários</option>
            <option value="dia">Dia</option>
            <option value="noite">Noite</option>
          </select>
        )}
      </div>
      {!entry ? (
        <div className="wiki-pending location-empty">
          <MapPin size={20} />
          <p>Localização ainda não importada.</p>
          <a href={sourceUrl} target="_blank" rel="noreferrer">
            Consultar na PBA Wiki <ExternalLink size={12} />
          </a>
        </div>
      ) : encounters.length === 0 ? (
        <div className="wiki-no-records location-empty">
          <Info size={20} />
          <p>Sem registro de encontro selvagem.</p>
          <small>Outras formas de obtenção não verificadas.</small>
        </div>
      ) : (
        <>
          {filtered.length ? (
            <>
              <div className="wiki-table-heading" aria-hidden="true">
                <span>Local</span>
                <span>Nível</span>
                <span>Chance</span>
                <span>Horário</span>
              </div>
              <div className="wiki-encounter-list">
                {filtered.map((encounter, i) => (
                  <EncounterRow
                    key={`${encounter.location}-${encounter.period}-${i}`}
                    encounter={encounter}
                  />
                ))}
              </div>
            </>
          ) : (
            <p className="wiki-filter-empty">Nenhum registro neste horário.</p>
          )}
        </>
      )}
      {entry && (
        <footer className="wiki-location-footer">
          <a
            className="wiki-original-link"
            href={entry.sourceUrl}
            target="_blank"
            rel="noreferrer"
            title={`Dados do Markdown · extração em ${formatSourceDate(wiki.source.extractedAt)}`}
          >
            PBA Wiki <ExternalLink size={11} />
          </a>
        </footer>
      )}
    </section>
  );
}
