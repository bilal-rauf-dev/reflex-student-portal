import { useId, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation.js';
import './SearchField.css';

export function SearchField({ id, placeholder, value, onChange, name, submit = false }) {
  const { t } = useTranslation();
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const input = useRef(null);
  const [internal, setInternal] = useState('');
  const text = value ?? internal;
  const label = placeholder ?? t('search.field.global');

  function change(next) {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  }

  return <div className="search-field">
    <label className="sr-only" htmlFor={inputId}>{label}</label>
    <input ref={input} id={inputId} type="search" name={name} value={text} placeholder={label}
      enterKeyHint="search" onChange={(event) => change(event.target.value)} />
    {submit ? <button type="submit" aria-label={t('search.title')}><Search size={20} aria-hidden="true" /></button>
      : <Search className="search-field__icon" size={20} aria-hidden="true" />}
    {text !== '' && <button type="button" aria-label={t('search.field.clear')} onClick={() => {
      change('');
      input.current?.focus();
    }}><X size={20} aria-hidden="true" /></button>}
  </div>;
}
