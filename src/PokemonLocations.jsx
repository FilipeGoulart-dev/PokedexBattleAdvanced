import { useState } from 'react';
import { MapPin, Info, ExternalLink, Sun, Moon, Clock } from 'lucide-react';
import wiki from './data/pba-locations.js';
import { filterWikiEncounters, formatChance, formatSourceDate, periodLabels } from './locations';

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
      <span className="wiki-level">
        {min == null ? 'Nível não informado' : `Nv. ${min}${min !== max ? `–${max}` : ''}`}
      </span>
      <span className="wiki-chance" aria-label={`Chance: ${formatChance(chance)}`}>
        {formatChance(chance)}
        {encounter.estimated ? ' (estimada)' : ''}
      </span>
      <span
        className={`wiki-period period-${period}`}
        aria-label={`Horário: ${periodLabels[period] || 'não informado'}`}
      >
        <PeriodIcon size={12} />
        {periodLabels[period] || 'Não informado'}
      </span>
    </article>
  );
}

export default function PokemonLocations({ p }) {
  const [period, setPeriod] = useState('all');
  const entry = wiki.species[p.id];
  const encounters = entry?.encounters || [];
  const filtered = filterWikiEncounters(encounters, period);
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
          <p>Não há dados de encontro de {p.name} nas fontes de Battle Advanced e Coop.</p>
          <small>A presença na Pokédex nacional não confirma a disponibilidade no jogo.</small>
          <a href={wiki.source.url} target="_blank" rel="noreferrer">
            Consultar na PBA Wiki <ExternalLink size={12} />
          </a>
        </div>
      ) : encounters.length === 0 ? (
        <div className="wiki-no-records location-empty">
          <Info size={20} />
          <p>Sem registro de encontro selvagem.</p>
          <small>
            {p.special
              ? 'Obtenção por evolução; encontros selvagens não informados.'
              : 'Outras formas de obtenção não verificadas.'}
          </small>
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
      {entry?.status === 'coop' && (
        <p className="fine-print">
          Pokémon adicionado com o mod Pokémon Battle Advanced Coop.{' '}
          {p.id === 443 &&
            'Chance estimada a partir de Machop no mesmo andar (16,67% na PBA Wiki); não é uma taxa confirmada do mod. Nível e horário não informados.'}
        </p>
      )}
      {entry && entry.status !== 'coop' && (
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
