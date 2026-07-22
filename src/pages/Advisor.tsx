import React, { useState } from 'react';
import { BotIcon, SendIcon, SparklesIcon } from 'lucide-react';
import { Panel, SectionHeading, StatusPill } from '../components/ExecutiveUI';
import { useI18n } from '../i18n';
export function Advisor() {
  const { t } = useI18n();
  const [prompt, setPrompt] = useState('');
  const [asked, setAsked] = useState(false);
  const suggestions = ['advisor.q1', 'advisor.q2', 'advisor.q3', 'advisor.q4'];
  const submit = () => {
    if (prompt.trim()) setAsked(true);
  };
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-7 text-center">
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-[#1ba6e8]/30 bg-[#169cda]/10 text-[#6ad1f6]">
          <BotIcon size={24} />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          {t('advisor.title')}
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
          {t('advisor.description')}
        </p>
      </div>
      <Panel className="overflow-hidden p-2">
        <div className="flex items-center gap-2 rounded-xl bg-[#0b131a] p-3">
          <SparklesIcon className="shrink-0 text-[#57c6f2]" size={20} />
          <input
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && submit()}
            placeholder={t('advisor.prompt')}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-600" />
          
          <button
            onClick={submit}
            className="flex items-center gap-1.5 rounded-lg bg-[#169cda] px-3 py-2 text-xs font-semibold text-white hover:bg-[#28afe8]">
            
            <SendIcon size={14} />
            {t('advisor.ask')}
          </button>
        </div>
      </Panel>
      <div className="mt-5 grid gap-5 lg:grid-cols-[.72fr_1.28fr]">
        <Panel className="p-5">
          <SectionHeading title={t('advisor.suggestions')} />
          {suggestions.map((key) =>
          <button
            key={key}
            onClick={() => {
              setPrompt(t(key));
              setAsked(true);
            }}
            className="mb-2 w-full rounded-xl border border-white/[.065] bg-white/[.02] p-3 text-start text-xs leading-5 text-slate-300 transition hover:border-[#33b8ec]/30 hover:bg-[#1ba6e8]/[.06]">
            
              {t(key)}
            </button>
          )}
        </Panel>
        <Panel className="min-h-[380px] p-5">
          <SectionHeading
            title={t('advisor.answer')}
            detail={asked ? prompt : t('advisor.source')} />
          
          <div className="rounded-xl border border-[#1ba6e8]/15 bg-[#1ba6e8]/[.045] p-5">
            <div className="flex items-center gap-2">
              <BotIcon size={17} className="text-[#66cef5]" />
              <p className="text-sm font-semibold text-white">
                {t('advisor.responseTitle')}
              </p>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              {t('advisor.response')}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
              'advisor.citation1',
              'advisor.citation2',
              'advisor.citation3'].
              map((key, index) =>
              <div
                key={key}
                className="flex items-center gap-1.5 rounded-lg border border-white/[.075] bg-[#0b131a] px-2.5 py-1.5">
                
                  <StatusPill status={index === 1 ? 'watch' : 'healthy'} />
                  <span className="text-[10px] text-slate-400">{t(key)}</span>
                </div>
              )}
            </div>
          </div>
        </Panel>
      </div>
    </div>);

}