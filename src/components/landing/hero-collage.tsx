import { Check, Sparkles } from 'lucide-react';

export interface HeroCollageProps {
  lang: 'zh' | 'en';
}

function Seal() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="size-full"
      aria-hidden="true"
    >
      <defs>
        <path
          id="ps-seal-path"
          d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
        />
      </defs>
      {/* 扇贝形印章底：由 16 个圆叠出一圈花瓣边 */}
      <g fill="#1B1B1B">
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * Math.PI * 2;
          const cx = 60 + Math.cos(angle) * 43;
          const cy = 60 + Math.sin(angle) * 43;
          return <circle key={i} cx={cx} cy={cy} r="11" />;
        })}
        <circle cx="60" cy="60" r="46" />
      </g>
      <circle cx="60" cy="60" r="49" fill="none" stroke="#1B1B1B" strokeWidth="1.5" strokeDasharray="2.5 4" opacity="0.55" />
      <text
        fill="#F8F6F2"
        fontSize="8.7"
        fontWeight="700"
        fontFamily="var(--font-bricolage), var(--font-geist-sans), sans-serif"
        letterSpacing="1.1"
      >
        <textPath href="#ps-seal-path" startOffset="2%">
          60 SKILLS · 22 PLAYBOOKS · 24 PRINCIPLES ·
        </textPath>
      </text>
      <g transform="translate(60 58)">
        <circle r="15" fill="#F4B63F" />
        <path
          d="M-6.5 0.5 L-1.8 5.2 L7 -3.8"
          fill="none"
          stroke="#1B1B1B"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <text
        x="60"
        y="86"
        textAnchor="middle"
        fill="#F8F6F2"
        fontSize="7.6"
        fontWeight="700"
        fontFamily="var(--font-bricolage), var(--font-geist-sans), sans-serif"
        letterSpacing="0.8"
      >
        PROVE IT
      </text>
    </svg>
  );
}

/**
 * 首页的「技能卡片堆」主图：四张手工拼贴卡 + 扇贝印章 + 缝线，
 * 全部用 HTML/CSS 与几何 SVG 画出来，文案就是站点真实的功能。
 */
export function HeroCollage({ lang }: HeroCollageProps) {
  const isZh = lang === 'zh';

  return (
    <div
      className="relative mx-auto w-full max-w-[580px] select-none"
      role="img"
      aria-label={
        isZh
          ? '四张拼贴卡片组成的 pstack 技能堆：/poteto-mode 总调度、/architect 先定形状、/prove-it-works 看真实产物、/interrogate 多模型对抗评审，中间盖着一枚写有 60 SKILLS · 22 PLAYBOOKS · 24 PRINCIPLES 的印章。'
          : 'A collage of four pstack skill cards: /poteto-mode routes the work, /architect settles shape first, /prove-it-works checks the real artifact, and /interrogate runs multi-model adversarial review, stamped with 60 SKILLS · 22 PLAYBOOKS · 24 PRINCIPLES.'
      }
    >
      <div className="relative aspect-[1/0.97] w-full">
        {/* 背景几何色块 */}
        <div className="absolute top-[0%] right-[1%] size-[55%] rotate-6 rounded-[28%] bg-[#F4B63F]" />
        <div className="absolute bottom-[1%] left-[0%] size-[39%] rounded-full bg-[#EC6A52]" />
        <div className="absolute top-[40%] left-[37%] size-[31%] rounded-full border-[11px] border-[#7C5CE0]/75" />
        <div className="absolute top-[7%] left-[3%] size-[13%] rounded-2xl bg-[#35A374]/85" />
        <div className="absolute right-[6%] bottom-[3%] size-[11%] rounded-full bg-[#EC6FA7]" />

        {/* 缝线路径 */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 560 545"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M86 122 C 190 46, 372 44, 452 128"
            stroke="rgba(27,27,27,0.4)"
            strokeWidth="2.2"
            strokeDasharray="3 9"
            strokeLinecap="round"
          />
          <path
            d="M92 428 C 186 502, 388 500, 470 414"
            stroke="rgba(27,27,27,0.4)"
            strokeWidth="2.2"
            strokeDasharray="3 9"
            strokeLinecap="round"
          />
          <path
            d="M42 300 C 16 244, 22 174, 58 122"
            stroke="rgba(27,27,27,0.32)"
            strokeWidth="2.2"
            strokeDasharray="3 9"
            strokeLinecap="round"
          />
        </svg>

        {/* 卡片 1：/poteto-mode（蓝） */}
        <div className="ps-rise absolute top-[6%] left-[2%] z-20 w-[57%] -rotate-3 rounded-[24px] bg-[#2A58C0] p-[4.6%] text-white shadow-[0_26px_46px_-24px_rgba(20,40,100,0.65)] transition-transform duration-300 hover:z-40 hover:rotate-0 hover:scale-[1.02]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[clamp(11px,2.7vw,14px)] font-bold">/poteto-mode</span>
            <span className="rounded-full bg-white/16 px-2 py-0.5 text-[clamp(9px,2.1vw,11px)] font-semibold">
              {isZh ? '总调度' : 'Front door'}
            </span>
          </div>
          <div
            className={`ps-display mt-3 leading-[1.08] text-white ${
              isZh
                ? 'text-[clamp(19px,5.1vw,30px)]'
                : 'text-[clamp(17px,4.4vw,25px)]'
            }`}
          >
            {isZh ? (
              <>
                说清目标，
                <br />
                其余交给它。
              </>
            ) : (
              <>
                State the goal.
                <br />
                It routes the rest.
              </>
            )}
          </div>
          <ul className="mt-3.5 space-y-1.5 text-[clamp(10px,2.5vw,12.5px)] leading-snug text-white/88">
            {(isZh
              ? ['匹配 22 个 playbook 之一', '步骤抄进待办清单', '按步调用 60 个技能']
              : ['Matches 1 of 22 playbooks', 'Copies steps to the todo list', 'Calls 60 skills as steps need']
            ).map((line) => (
              <li key={line} className="flex items-center gap-1.5">
                <span className="flex size-[clamp(12px,3vw,15px)] shrink-0 items-center justify-center rounded-full bg-[#F4B63F] text-[#1B1B1B]">
                  <Check className="size-[70%]" strokeWidth={3.5} aria-hidden="true" />
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 卡片 2：/architect（纸白） */}
        <div className="ps-rise absolute top-[17%] right-[1%] z-[25] w-[47%] rotate-[2.5deg] rounded-[22px] border border-[#1B1B1B]/10 bg-[#FFFDF8] p-[4.2%] text-[#1B1B1B] shadow-[0_24px_44px_-24px_rgba(27,27,27,0.5)] [animation-delay:90ms] transition-transform duration-300 hover:z-40 hover:rotate-0 hover:scale-[1.02]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-[#5E43C7] px-2 py-0.5 text-[clamp(9px,2.1vw,11px)] font-semibold text-white">
              {isZh ? '设计与规划' : 'Design'}
            </span>
            <span className="font-mono text-[clamp(10px,2.3vw,12px)] font-bold text-[#1B1B1B]">/architect</span>
          </div>
          <div className="ps-display mt-2.5 text-[clamp(16px,4.2vw,24px)] leading-[1.12] text-[#1B1B1B]">
            {isZh ? (
              <>
                先定形状，
                <br />
                再写代码。
              </>
            ) : (
              <>
                Settle the shape
                <br />
                before the code.
              </>
            )}
          </div>
          <div className="mt-3 flex items-center gap-1 font-mono text-[clamp(8.5px,2.1vw,11px)] font-semibold">
            <span className="rounded-md border border-[#5E43C7]/35 bg-[#7C5CE0]/12 px-1.5 py-0.5 text-[#4A32AB]">
              {isZh ? '类型' : 'types'}
            </span>
            <span className="text-[#1B1B1B]/45">→</span>
            <span className="rounded-md border border-[#5E43C7]/35 bg-[#7C5CE0]/12 px-1.5 py-0.5 text-[#4A32AB]">
              {isZh ? '签名' : 'signatures'}
            </span>
            <span className="text-[#1B1B1B]/45">→</span>
            <span className="rounded-md border border-[#5E43C7]/35 bg-[#7C5CE0]/12 px-1.5 py-0.5 text-[#4A32AB]">
              {isZh ? '边界' : 'boundaries'}
            </span>
          </div>
          <p className="mt-2 text-[clamp(9.5px,2.3vw,11.5px)] leading-snug text-[#1B1B1B]/65">
            {isZh ? '选调用方知道最少的那种。' : 'Callers need to know the least.'}
          </p>
        </div>

        {/* 卡片 3：/prove-it-works（珊瑚） */}
        <div className="ps-rise absolute bottom-[1%] left-[2%] z-30 w-[54%] -rotate-2 rounded-[24px] bg-[#EC6A52] p-[4.4%] text-[#1B1B1B] shadow-[0_26px_46px_-24px_rgba(150,50,30,0.55)] [animation-delay:180ms] transition-transform duration-300 hover:z-40 hover:rotate-0 hover:scale-[1.02]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[clamp(11px,2.7vw,14px)] font-bold">/prove-it-works</span>
            <span className="flex size-[clamp(20px,5vw,28px)] items-center justify-center rounded-full bg-[#1B1B1B] text-[#F8F6F2]">
              <Check className="size-[58%]" strokeWidth={3.5} aria-hidden="true" />
            </span>
          </div>
          <div className="ps-display mt-2.5 text-[clamp(18px,4.6vw,27px)] leading-[1.08]">
            {isZh ? (
              <>
                看真实产物，
                <br />
                不看「能编译」。
              </>
            ) : (
              <>
                Check the real artifact,
                <br />
                not “it compiles”.
              </>
            )}
          </div>
          <div className="mt-3 flex items-center gap-2.5">
            <span className="shrink-0 rounded-xl bg-[#1B1B1B] px-2.5 py-1 font-mono text-[clamp(11px,2.8vw,15px)] font-bold whitespace-nowrap text-[#F4B63F]">
              12 / 12
            </span>
            <span className="text-[clamp(9.5px,2.3vw,11.5px)] leading-snug font-medium text-[#1B1B1B]/75">
              {isZh ? '真实导入流程跑通，写进去的记录逐条读完。' : 'The real import ran; every written record was read back.'}
            </span>
          </div>
        </div>

        {/* 卡片 4：/interrogate（黄） */}
        <div className="ps-rise absolute right-[1%] bottom-[0%] z-[26] w-[46%] rotate-[3deg] rounded-[22px] bg-[#F4B63F] p-[4.2%] text-[#1B1B1B] shadow-[0_24px_44px_-24px_rgba(120,80,10,0.5)] [animation-delay:270ms] transition-transform duration-300 hover:z-40 hover:rotate-0 hover:scale-[1.02]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[clamp(10px,2.5vw,13px)] font-bold">/interrogate</span>
          </div>
          <div
            className={`ps-display mt-2 leading-[1.1] ${
              isZh
                ? 'text-[clamp(16px,4.1vw,23px)]'
                : 'text-[clamp(14px,3.5vw,20px)]'
            }`}
          >
            {isZh ? (
              <>
                3 个对手，
                <br />
                只留能复现的发现。
              </>
            ) : (
              <>
                3 adversaries.
                <br />
                Only proven findings stay.
              </>
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {[
              { label: 'fable high', color: '#EC6A52' },
              { label: 'opus high', color: '#2A58C0' },
              { label: 'gemini xhigh', color: '#5E43C7' },
            ].map((m) => (
              <span
                key={m.label}
                className="inline-flex items-center gap-1 rounded-full border border-[#1B1B1B]/15 bg-[#FFF8E8]/65 px-1.5 py-0.5 font-mono text-[clamp(8.5px,2vw,10.5px)] font-semibold"
              >
                <span className="size-1.5 rounded-full" style={{ backgroundColor: m.color }} />
                {m.label}
              </span>
            ))}
          </div>
        </div>

        {/* 扇贝印章 */}
        <div className="ps-seal absolute top-[0%] right-[3%] z-[35] w-[22%] rotate-[8deg] transition-transform duration-300 hover:scale-105 hover:rotate-0">
          <Seal />
        </div>

        {/* 小星星装饰（几何 SVG） */}
        <Sparkles
          className="absolute top-[46%] left-[0%] z-10 size-[clamp(18px,4vw,28px)] -rotate-12 text-[#1B1B1B]"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
