import React, { useState, useMemo } from 'react';
import { jsPDF } from 'jspdf';
import { toPng } from 'html-to-image';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Filter,
  HelpCircle,
  History,
  Info,
  Loader2,
  PlayCircle,
  SkipForward,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { DifficultyLevel, QuizHistoryEntry } from '../types';
import { speakEnglish } from '../utils/audio';
import { getLevelPassThreshold } from '../utils/brandConfig';

export function computeQuizGrade(percent: number): string {
  if (percent >= 90) return 'A';
  if (percent >= 80) return 'B';
  if (percent >= 70) return 'C';
  if (percent >= 60) return 'D';
  if (percent >= 50) return 'E';
  return 'F';
}

export function formatDurationCompact(seconds?: number): string {
  const safe = Math.max(0, Math.round(seconds || 0));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatHistoryDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}

function getGradeBadgeClass(grade: string): string {
  switch (grade) {
    case 'A':
    case 'B':
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40';
    case 'C':
      return 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/40';
    case 'D':
    case 'E':
      return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40';
    default:
      return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40';
  }
}

function escapeCsvCell(val: string | number | undefined): string {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function escapeHtml(val: string | number | undefined): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function renderHtmlToA4Pdf(htmlContent: string, filename: string): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  const wrapper = document.createElement('div');
  wrapper.style.position = 'fixed';
  wrapper.style.left = '-99999px';
  wrapper.style.top = '0';
  wrapper.style.width = '794px';
  wrapper.style.background = '#ffffff';
  wrapper.style.color = '#0f172a';
  wrapper.style.padding = '28px 32px';
  wrapper.style.fontFamily = "'Plus Jakarta Sans', 'Inter', 'Noto Sans Khmer', sans-serif";
  wrapper.style.zIndex = '-1';
  wrapper.innerHTML = htmlContent;
  document.body.appendChild(wrapper);

  try {
    await new Promise((r) => setTimeout(r, 80));
    const width = wrapper.scrollWidth || 794;
    const height = wrapper.scrollHeight || 1123;
    const dataUrl = await toPng(wrapper, {
      cacheBust: true,
      pixelRatio: 2,
      backgroundColor: '#ffffff',
      width,
      height,
    });

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (height * imgWidth) / width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pageHeight;

    while (heightLeft > 2) {
      position -= pageHeight;
      pdf.addPage();
      pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
    return true;
  } catch (err) {
    console.warn('HTML-to-PDF fallback triggered:', err);
    return false;
  } finally {
    if (wrapper.parentNode) {
      wrapper.parentNode.removeChild(wrapper);
    }
  }
}

export async function exportAttemptPdf(entry: QuizHistoryEntry, isEn = true): Promise<void> {
  const totalQ = entry.totalQuestions ?? entry.total;
  const correct = entry.correctCount ?? entry.score;
  const skipped = entry.skippedCount ?? 0;
  const wrong = entry.wrongCount ?? Math.max(0, totalQ - correct - skipped);
  const avg = entry.averagePercent ?? (totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0);
  const grade = entry.grade || computeQuizGrade(avg);
  const title = entry.title || `Quiz (${entry.level.toUpperCase()})`;
  const reviewItems = entry.reviewItems || [];

  const rowsHtml = reviewItems
    .slice(0, 60)
    .map((item) => {
      const userChoice = item.isSkipped
        ? isEn
          ? '(Skipped)'
          : '(បានរំលង)'
        : item.type === 'fill-blank'
        ? item.selectedOptionId || ''
        : item.options.find((o) => o.id === item.selectedOptionId)?.text || item.selectedOptionId || '';
      const correctChoice =
        item.type === 'fill-blank'
          ? item.correctTextAnswer || item.options[0]?.text || ''
          : item.options.find((o) => o.id === item.correctOptionId)?.text || item.correctTextAnswer || '';
      const statusColor = item.isCorrect ? '#047857' : item.isSkipped ? '#b45309' : '#be123c';
      const statusLabel = item.isCorrect ? 'Correct' : item.isSkipped ? 'Skipped' : 'Wrong';
      return `
        <tr style="border-bottom:1px solid #e2e8f0;">
          <td style="padding:7px 6px;font-weight:700;color:#4f46e5;">Q${item.questionNumber}</td>
          <td style="padding:7px 6px;color:#0f172a;">${escapeHtml(item.promptEn)}</td>
          <td style="padding:7px 6px;color:#334155;">${escapeHtml(userChoice)}</td>
          <td style="padding:7px 6px;color:#065f46;font-weight:600;">${escapeHtml(correctChoice)}</td>
          <td style="padding:7px 6px;font-weight:700;color:${statusColor};">${statusLabel}</td>
          <td style="padding:7px 6px;text-align:right;font-family:monospace;">${formatDurationCompact(item.timeSpentSeconds)}</td>
        </tr>
      `;
    })
    .join('');

  const html = `
    <div style="border-bottom:2px solid #4f46e5;padding-bottom:14px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:flex-end;">
      <div>
        <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#4f46e5;">Angkor English • Assessment Report</div>
        <h1 style="margin:4px 0 0;font-size:20px;font-weight:800;color:#0f172a;">${escapeHtml(title)}</h1>
        <div style="font-size:12px;color:#475569;margin-top:3px;">Level: ${escapeHtml(entry.level.toUpperCase())} • ${escapeHtml(formatHistoryDateTime(entry.date))}</div>
      </div>
      <div style="text-align:right;">
        <div style="display:inline-block;padding:6px 14px;border-radius:10px;background:#eef2ff;border:1px solid #c7d2fe;font-size:16px;font-weight:900;color:#3730a3;">Grade ${escapeHtml(grade)}</div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:18px;">
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;">
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Score</div>
        <div style="font-size:16px;font-weight:800;color:#0f172a;margin-top:2px;">${entry.score}/${totalQ}</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;">
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Average</div>
        <div style="font-size:16px;font-weight:800;color:#047857;margin-top:2px;">${avg}%</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;">
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Correct</div>
        <div style="font-size:16px;font-weight:800;color:#059669;margin-top:2px;">${correct}</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;">
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Wrong / Skip</div>
        <div style="font-size:16px;font-weight:800;color:#be123c;margin-top:2px;">${wrong} / ${skipped}</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;">
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Duration</div>
        <div style="font-size:16px;font-weight:800;color:#4f46e5;margin-top:2px;">${formatDurationCompact(entry.durationSeconds)}</div>
      </div>
    </div>
    ${
      reviewItems.length > 0
        ? `
      <table style="width:100%;border-collapse:collapse;font-size:11px;">
        <thead>
          <tr style="background:#f1f5f9;border-bottom:2px solid #cbd5e1;text-align:left;color:#334155;text-transform:uppercase;font-size:10px;">
            <th style="padding:8px 6px;">Q#</th>
            <th style="padding:8px 6px;">Question</th>
            <th style="padding:8px 6px;">Your Answer</th>
            <th style="padding:8px 6px;">Correct Answer</th>
            <th style="padding:8px 6px;">Status</th>
            <th style="padding:8px 6px;text-align:right;">Time</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `
        : `<p style="font-size:12px;color:#64748b;">Summary record only (no individual question breakdown stored for this attempt).</p>`
    }
  `;

  const filename = `quiz-report-${entry.quizId}.pdf`;
  const ok = await renderHtmlToA4Pdf(html, filename);
  if (!ok) {
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    pdf.setFontSize(16);
    pdf.text(`Angkor English - Quiz Report`, 14, 18);
    pdf.setFontSize(11);
    pdf.text(`${title} (${entry.level.toUpperCase()})`, 14, 26);
    pdf.text(`Score: ${entry.score}/${totalQ} (${avg}%) | Grade: ${grade} | Duration: ${formatDurationCompact(entry.durationSeconds)}`, 14, 33);
    pdf.text(`Date: ${formatHistoryDateTime(entry.date)}`, 14, 40);
    let y = 50;
    reviewItems.slice(0, 40).forEach((item) => {
      if (y > 275) {
        pdf.addPage();
        y = 18;
      }
      const status = item.isCorrect ? 'Correct' : item.isSkipped ? 'Skipped' : 'Wrong';
      pdf.setFontSize(9);
      pdf.text(`Q${item.questionNumber} [${status}]: ${item.promptEn.slice(0, 75)}`, 14, y);
      y += 6;
    });
    pdf.save(filename);
  }
}

export async function exportAllHistoryPdf(entries: QuizHistoryEntry[], isEn = true): Promise<void> {
  const totalTests = entries.length;
  const avgPct =
    totalTests > 0
      ? Math.round(
          entries.reduce((acc, h) => {
            const tq = h.totalQuestions ?? h.total;
            return acc + (h.averagePercent ?? (tq > 0 ? Math.round((h.score / tq) * 100) : 0));
          }, 0) / totalTests
        )
      : 0;
  const bestPct = entries.reduce((best, h) => {
    const tq = h.totalQuestions ?? h.total;
    const pct = h.averagePercent ?? (tq > 0 ? Math.round((h.score / tq) * 100) : 0);
    return Math.max(best, pct);
  }, 0);
  const totalDuration = entries.reduce((sum, h) => sum + (h.durationSeconds || 0), 0);

  const rowsHtml = entries
    .map((entry) => {
      const totalQ = entry.totalQuestions ?? entry.total;
      const correct = entry.correctCount ?? entry.score;
      const skipped = entry.skippedCount ?? 0;
      const wrong = entry.wrongCount ?? Math.max(0, totalQ - correct - skipped);
      const avg = entry.averagePercent ?? (totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0);
      const grade = entry.grade || computeQuizGrade(avg);
      const title = entry.title || (isEn ? 'Standard Quiz' : 'តេស្តស្តង់ដារ');
      return `
        <tr style="border-bottom:1px solid #e2e8f0;">
          <td style="padding:7px 6px;font-weight:700;color:#0f172a;">${escapeHtml(title)} <span style="font-size:10px;color:#4f46e5;">(${escapeHtml(entry.level.toUpperCase())})</span></td>
          <td style="padding:7px 5px;text-align:center;">${totalQ}</td>
          <td style="padding:7px 5px;text-align:center;color:#047857;font-weight:700;">${correct}</td>
          <td style="padding:7px 5px;text-align:center;color:#be123c;font-weight:700;">${wrong}</td>
          <td style="padding:7px 5px;text-align:center;color:#b45309;font-weight:700;">${skipped}</td>
          <td style="padding:7px 5px;text-align:center;font-weight:700;">${entry.score}/${totalQ}</td>
          <td style="padding:7px 5px;text-align:center;color:#4338ca;font-weight:800;">${avg}%</td>
          <td style="padding:7px 5px;text-align:center;font-weight:900;">${escapeHtml(grade)}</td>
          <td style="padding:7px 6px;font-family:monospace;font-size:10px;">${escapeHtml(formatHistoryDateTime(entry.date))}</td>
          <td style="padding:7px 6px;text-align:right;font-family:monospace;">${formatDurationCompact(entry.durationSeconds)}</td>
        </tr>
      `;
    })
    .join('');

  const html = `
    <div style="border-bottom:2px solid #4f46e5;padding-bottom:14px;margin-bottom:16px;">
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#4f46e5;">Angkor English • Assessment Records</div>
      <h1 style="margin:4px 0 0;font-size:20px;font-weight:800;color:#0f172a;">Test History Report</h1>
      <div style="font-size:12px;color:#475569;margin-top:3px;">Generated on ${escapeHtml(formatHistoryDateTime(new Date().toISOString()))}</div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:18px;">
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;">
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Total Tests</div>
        <div style="font-size:16px;font-weight:800;color:#0f172a;margin-top:2px;">${totalTests}</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;">
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Best Score</div>
        <div style="font-size:16px;font-weight:800;color:#047857;margin-top:2px;">${bestPct}%</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;">
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Average</div>
        <div style="font-size:16px;font-weight:800;color:#4f46e5;margin-top:2px;">${avgPct}%</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;">
        <div style="font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700;">Total Duration</div>
        <div style="font-size:16px;font-weight:800;color:#b45309;margin-top:2px;">${formatDurationCompact(totalDuration)}</div>
      </div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:11px;">
      <thead>
        <tr style="background:#f1f5f9;border-bottom:2px solid #cbd5e1;text-align:left;color:#334155;text-transform:uppercase;font-size:10px;">
          <th style="padding:8px 6px;">Name / Level</th>
          <th style="padding:8px 5px;text-align:center;">Qs</th>
          <th style="padding:8px 5px;text-align:center;">Correct</th>
          <th style="padding:8px 5px;text-align:center;">Wrong</th>
          <th style="padding:8px 5px;text-align:center;">Skip</th>
          <th style="padding:8px 5px;text-align:center;">Score</th>
          <th style="padding:8px 5px;text-align:center;">Avg</th>
          <th style="padding:8px 5px;text-align:center;">Grade</th>
          <th style="padding:8px 6px;">Date / Time</th>
          <th style="padding:8px 6px;text-align:right;">Duration</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;

  const filename = 'angkor-english-test-history.pdf';
  const ok = await renderHtmlToA4Pdf(html, filename);
  if (!ok) {
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    pdf.setFontSize(16);
    pdf.text('Angkor English - Test History Report', 14, 18);
    pdf.setFontSize(10);
    pdf.text(`Total Tests: ${totalTests} | Best: ${bestPct}% | Average: ${avgPct}%`, 14, 26);
    let y = 36;
    entries.forEach((entry, idx) => {
      if (y > 275) {
        pdf.addPage();
        y = 18;
      }
      const totalQ = entry.totalQuestions ?? entry.total;
      const avg = entry.averagePercent ?? (totalQ > 0 ? Math.round((entry.score / totalQ) * 100) : 0);
      const grade = entry.grade || computeQuizGrade(avg);
      pdf.text(
        `${idx + 1}. ${(entry.title || 'Quiz').slice(0, 34)} (${entry.level.toUpperCase()}) - ${entry.score}/${totalQ} (${avg}%, Grade ${grade}) - ${formatHistoryDateTime(entry.date)}`,
        14,
        y
      );
      y += 6.5;
    });
    pdf.save(filename);
  }
}

export function exportAttemptCsv(entry: QuizHistoryEntry): void {
  const totalQ = entry.totalQuestions ?? entry.total;
  const correct = entry.correctCount ?? entry.score;
  const skipped = entry.skippedCount ?? 0;
  const wrong = entry.wrongCount ?? Math.max(0, totalQ - correct - skipped);
  const avg = entry.averagePercent ?? (totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0);
  const grade = entry.grade || computeQuizGrade(avg);
  const title = entry.title || `Quiz (${entry.level.toUpperCase()})`;

  const lines: string[] = [
    ['Quiz Title', 'Level', 'Date/Time', 'Duration', 'Total Questions', 'Correct', 'Wrong', 'Skipped', 'Score', 'Average (%)', 'Grade'].map(escapeCsvCell).join(','),
    [title, entry.level.toUpperCase(), formatHistoryDateTime(entry.date), formatDurationCompact(entry.durationSeconds), totalQ, correct, wrong, skipped, `${entry.score}/${totalQ}`, `${avg}%`, grade].map(escapeCsvCell).join(','),
  ];

  if (entry.reviewItems && entry.reviewItems.length > 0) {
    lines.push('');
    lines.push(['Q#', 'Question', 'Your Answer', 'Correct Answer', 'Status', 'Points', 'Time Spent (s)'].map(escapeCsvCell).join(','));
    entry.reviewItems.forEach((item) => {
      const userChoice = item.isSkipped
        ? '(Skipped)'
        : item.type === 'fill-blank'
        ? (item.selectedOptionId || '')
        : (item.options.find((o) => o.id === item.selectedOptionId)?.text || item.selectedOptionId || '');
      const correctChoice = item.type === 'fill-blank'
        ? (item.correctTextAnswer || item.options[0]?.text || '')
        : (item.options.find((o) => o.id === item.correctOptionId)?.text || item.correctTextAnswer || '');
      const status = item.isCorrect ? 'Correct' : item.isSkipped ? 'Skipped' : 'Wrong';
      lines.push([`Q${item.questionNumber}`, item.promptEn, userChoice, correctChoice, status, item.points, item.timeSpentSeconds].map(escapeCsvCell).join(','));
    });
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `quiz-report-${entry.quizId}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportAllHistoryCsv(entries: QuizHistoryEntry[]): void {
  const lines: string[] = [
    ['Quiz ID', 'Name / Level', 'Total Questions', 'Correct', 'Wrong', 'Skipped', 'Score', 'Average (%)', 'Grade', 'Date / Time', 'Duration'].map(escapeCsvCell).join(','),
  ];
  entries.forEach((entry) => {
    const totalQ = entry.totalQuestions ?? entry.total;
    const correct = entry.correctCount ?? entry.score;
    const skipped = entry.skippedCount ?? 0;
    const wrong = entry.wrongCount ?? Math.max(0, totalQ - correct - skipped);
    const avg = entry.averagePercent ?? (totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0);
    const grade = entry.grade || computeQuizGrade(avg);
    const title = entry.title || `Quiz (${entry.level.toUpperCase()})`;
    lines.push([
      entry.quizId,
      `${title} (${entry.level.toUpperCase()})`,
      totalQ,
      correct,
      wrong,
      skipped,
      `${entry.score}/${totalQ}`,
      `${avg}%`,
      grade,
      formatHistoryDateTime(entry.date),
      formatDurationCompact(entry.durationSeconds),
    ].map(escapeCsvCell).join(','));
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `angkor-english-test-history.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

interface QuizHistoryTableViewProps {
  history: QuizHistoryEntry[];
  isEn: boolean;
  onReviewEntry: (entry: QuizHistoryEntry) => void;
  onStartQuizClick: () => void;
  onOpenCertificate?: (level?: DifficultyLevel | 'all') => void;
}

export const QuizHistoryTableView: React.FC<QuizHistoryTableViewProps> = ({
  history,
  isEn,
  onReviewEntry,
  onStartQuizClick,
  onOpenCertificate,
}) => {
  const [levelFilter, setLevelFilter] = useState<'all' | DifficultyLevel>('all');
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const sortedHistory = useMemo(() => {
    return [...history]
      .reverse()
      .filter((entry) => levelFilter === 'all' || entry.level === levelFilter);
  }, [history, levelFilter]);

  const summary = useMemo(() => {
    if (history.length === 0) {
      return { totalTests: 0, bestAvg: 0, avgScore: 0, totalSeconds: 0 };
    }
    let sumPct = 0;
    let bestPct = 0;
    let totalSecs = 0;
    history.forEach((h) => {
      const totalQ = h.totalQuestions ?? h.total;
      const pct = h.averagePercent ?? (totalQ > 0 ? Math.round((h.score / totalQ) * 100) : 0);
      sumPct += pct;
      if (pct > bestPct) bestPct = pct;
      totalSecs += h.durationSeconds || 0;
    });
    return {
      totalTests: history.length,
      bestAvg: bestPct,
      avgScore: Math.round(sumPct / history.length),
      totalSeconds: totalSecs,
    };
  }, [history]);

  const handleExportAllPdf = async () => {
    if (isExportingPdf || sortedHistory.length === 0) return;
    setIsExportingPdf(true);
    try {
      await exportAllHistoryPdf(sortedHistory, isEn);
    } finally {
      setIsExportingPdf(false);
    }
  };

  return (
    <div className={`space-y-4 sm:space-y-5 ${isEn ? 'font-english' : 'font-khmer'}`}>
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900 rounded-3xl p-4 sm:p-6 text-slate-900 dark:text-white border border-indigo-200/90 dark:border-indigo-800/70 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">
            <History className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Assessment Records' : 'កំណត់ត្រាប្រឡង'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            {isEn ? 'Test History' : 'ប្រវត្តិធ្វើតេស្ត'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            {isEn
              ? 'View your completed exam attempts, scores, grades, and open question-by-question answer reviews.'
              : 'ពិនិត្យលទ្ធផលប្រឡង ពិន្ទុ និទ្ទេស និងបើកមើលចម្លើយលម្អិតនៃសំណួរនីមួយៗ។'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {sortedHistory.length > 0 && (
            <>
              <button
                type="button"
                id="btn-export-all-quiz-history-pdf"
                onClick={handleExportAllPdf}
                disabled={isExportingPdf}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs disabled:opacity-60"
              >
                {isExportingPdf ? (
                  <Loader2 className="w-4 h-4 text-rose-600 dark:text-rose-400 animate-spin" />
                ) : (
                  <FileText className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                )}
                <span>{isEn ? 'Export PDF' : 'ទាញយក PDF'}</span>
              </button>
              <button
                type="button"
                id="btn-export-all-quiz-history"
                onClick={() => exportAllHistoryCsv(sortedHistory)}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{isEn ? 'Export CSV' : 'ទាញយក CSV'}</span>
              </button>
            </>
          )}
          <button
            type="button"
            id="btn-history-take-new-quiz"
            onClick={onStartQuizClick}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
          >
            <PlayCircle className="w-4 h-4" />
            <span>{isEn ? 'Take New Quiz' : 'ធ្វើតេស្តថ្មី'}</span>
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 text-slate-900 dark:text-white shadow-2xs">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {isEn ? 'Total Tests' : 'តេស្តសរុប'}
          </div>
          <div className="text-xl font-black font-mono tabular-nums text-slate-900 dark:text-white mt-1">
            {summary.totalTests}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 text-slate-900 dark:text-white shadow-2xs">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {isEn ? 'Best Score' : 'ពិន្ទុខ្ពស់បំផុត'}
          </div>
          <div className="text-xl font-black font-mono tabular-nums text-emerald-600 dark:text-emerald-400 mt-1">
            {summary.bestAvg}%
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 text-slate-900 dark:text-white shadow-2xs">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {isEn ? 'Average' : 'មធ្យមភាគ'}
          </div>
          <div className="text-xl font-black font-mono tabular-nums text-indigo-600 dark:text-indigo-300 mt-1">
            {summary.avgScore}%
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 text-slate-900 dark:text-white shadow-2xs">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {isEn ? 'Total Duration' : 'រយៈពេលសរុប'}
          </div>
          <div className="text-xl font-black font-mono tabular-nums text-amber-600 dark:text-amber-300 mt-1">
            {formatDurationCompact(summary.totalSeconds)}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3 shadow-2xs">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
          <Filter className="w-3.5 h-3.5 text-indigo-500" />
          <span>{isEn ? 'Filter by Level:' : 'ចម្រោះតាមកម្រិត៖'}</span>
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {isEn
                ? lvl === 'all'
                  ? 'All'
                  : lvl.charAt(0).toUpperCase() + lvl.slice(1)
                : lvl === 'all'
                ? 'ទាំងអស់'
                : lvl === 'beginner'
                ? 'ដំបូង'
                : lvl === 'intermediate'
                ? 'មធ្យម'
                : 'ខ្ពស់'}
            </button>
          ))}
        </div>
      </div>

      {/* Test History Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm overflow-hidden">
        {sortedHistory.length === 0 ? (
          <div className="py-14 px-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
              <History className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {isEn ? 'No test history recorded yet' : 'មិនទាន់មានប្រវត្តិធ្វើតេស្តនៅឡើយទេ'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              {isEn
                ? 'Complete any quiz to view your score breakdown, grade, duration, and detailed answer review here.'
                : 'សូមបញ្ចប់ការធ្វើតេស្តណាមួយ ដើម្បីមើលពិន្ទុ និទ្ទេស រយៈពេល និងពិនិត្យចម្លើយលម្អិតនៅទីនេះ។'}
            </p>
            <button
              type="button"
              onClick={onStartQuizClick}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer transition"
            >
              <PlayCircle className="w-4 h-4" />
              <span>{isEn ? 'Start a Quiz' : 'ចាប់ផ្តើមធ្វើតេស្ត'}</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[960px]">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-indigo-100 border-b border-slate-200 dark:border-slate-700 text-[11px] font-bold uppercase tracking-wider">
                  <th className="py-3 px-3 text-center">{isEn ? 'Actions' : 'សកម្មភាព'}</th>
                  <th className="py-3 px-3">{isEn ? 'Name / Level' : 'ឈ្មោះ / កម្រិត'}</th>
                  <th className="py-3 px-2.5 text-center">{isEn ? 'Total Qs' : 'សំណួរសរុប'}</th>
                  <th className="py-3 px-2.5 text-center">{isEn ? 'Correct' : 'ត្រូវ'}</th>
                  <th className="py-3 px-2.5 text-center">{isEn ? 'Wrong' : 'ខុស'}</th>
                  <th className="py-3 px-2.5 text-center">{isEn ? 'Skipped' : 'រំលង'}</th>
                  <th className="py-3 px-2.5 text-center">{isEn ? 'Score' : 'ពិន្ទុ'}</th>
                  <th className="py-3 px-2.5 text-center">{isEn ? 'Average (%)' : 'មធ្យមភាគ'}</th>
                  <th className="py-3 px-2.5 text-center">{isEn ? 'Grade' : 'និទ្ទេស'}</th>
                  <th className="py-3 px-3">{isEn ? 'Date / Time' : 'កាលបរិច្ឆេទ'}</th>
                  <th className="py-3 px-3 text-right">{isEn ? 'Duration' : 'រយៈពេល'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                {sortedHistory.map((entry) => {
                  const totalQ = entry.totalQuestions ?? entry.total;
                  const correct = entry.correctCount ?? entry.score;
                  const skipped = entry.skippedCount ?? 0;
                  const wrong = entry.wrongCount ?? Math.max(0, totalQ - correct - skipped);
                  const avg = entry.averagePercent ?? (totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0);
                  const grade = entry.grade || computeQuizGrade(avg);
                  const canReview = Boolean(entry.reviewItems && entry.reviewItems.length > 0);
                  const certEligible = Boolean(entry.certificateEarned || (avg >= getLevelPassThreshold() && totalQ >= 20));
                  const displayName = entry.title || (isEn ? `Standard Quiz` : `តេស្តស្តង់ដារ`);

                  return (
                    <tr
                      key={entry.quizId}
                      onClick={() => {
                        if (canReview) onReviewEntry(entry);
                      }}
                      className={`transition-colors ${
                        canReview
                          ? 'hover:bg-indigo-50/70 dark:hover:bg-slate-800/80 cursor-pointer'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      {/* Actions */}
                      <td className="py-3 px-3 text-center whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={!canReview}
                            onClick={() => onReviewEntry(entry)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition ${
                              canReview
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-2xs'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                            }`}
                            title={
                              canReview
                                ? isEn
                                  ? 'Review Questions & Answers'
                                  : 'ពិនិត្យមើលសំណួរ និងចម្លើយ'
                                : isEn
                                ? 'Legacy attempt without saved questions'
                                : 'កំណត់ត្រាចាស់មិនមានសំណួរលម្អិត'
                            }
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{isEn ? 'Review' : 'ពិនិត្យ'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => exportAttemptPdf(entry, isEn)}
                            className="p-1.5 rounded-lg bg-rose-50 dark:bg-slate-800 hover:bg-rose-100 dark:hover:bg-slate-700 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-slate-700 transition cursor-pointer"
                            title={isEn ? 'Download PDF report' : 'ទាញយករបាយការណ៍ PDF'}
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => exportAttemptCsv(entry)}
                            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition cursor-pointer"
                            title={isEn ? 'Download CSV report' : 'ទាញយករបាយការណ៍ CSV'}
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>

                          {certEligible && onOpenCertificate && (
                            <button
                              type="button"
                              onClick={() => onOpenCertificate(entry.level)}
                              className="p-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/50 hover:bg-amber-200 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700 transition cursor-pointer"
                              title={isEn ? 'View Certificate' : 'មើលវិញ្ញាបនបត្រ'}
                            >
                              <Award className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>

                      {/* Name / Level */}
                      <td className="py-3 px-3">
                        <div className="font-bold text-slate-900 dark:text-white line-clamp-1 max-w-[200px]" title={displayName}>
                          {displayName}
                        </div>
                        <span className="inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800">
                          {entry.level}
                        </span>
                      </td>

                      {/* Total Questions */}
                      <td className="py-3 px-2.5 text-center font-mono font-bold tabular-nums text-slate-800 dark:text-slate-200">
                        {totalQ}
                      </td>

                      {/* Correct */}
                      <td className="py-3 px-2.5 text-center font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                        {correct}
                      </td>

                      {/* Wrong */}
                      <td className="py-3 px-2.5 text-center font-mono font-bold tabular-nums text-rose-600 dark:text-rose-400">
                        {wrong}
                      </td>

                      {/* Skipped */}
                      <td className="py-3 px-2.5 text-center font-mono font-bold tabular-nums text-amber-700 dark:text-amber-300">
                        {skipped}
                      </td>

                      {/* Score */}
                      <td className="py-3 px-2.5 text-center font-mono font-extrabold tabular-nums text-slate-900 dark:text-white">
                        {entry.score}/{totalQ}
                      </td>

                      {/* Average % */}
                      <td className="py-3 px-2.5 text-center font-mono font-extrabold tabular-nums text-indigo-700 dark:text-indigo-300">
                        {avg}%
                      </td>

                      {/* Grade */}
                      <td className="py-3 px-2.5 text-center">
                        <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-black border ${getGradeBadgeClass(grade)}`}>
                          {grade}
                        </span>
                      </td>

                      {/* Date / Time */}
                      <td className="py-3 px-3 font-mono text-[11px] tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {formatHistoryDateTime(entry.date)}
                      </td>

                      {/* Duration */}
                      <td className="py-3 px-3 text-right font-mono font-bold tabular-nums text-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {formatDurationCompact(entry.durationSeconds)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

interface QuizAnswerReviewViewProps {
  entry: QuizHistoryEntry;
  isEn: boolean;
  speechRate: number;
  onBackToHistory: () => void;
  onTakeQuizAgain: () => void;
  onOpenCertificate?: (level?: DifficultyLevel | 'all') => void;
}

export const QuizAnswerReviewView: React.FC<QuizAnswerReviewViewProps> = ({
  entry,
  isEn,
  speechRate,
  onBackToHistory,
  onTakeQuizAgain,
  onOpenCertificate,
}) => {
  const [filter, setFilter] = useState<'all' | 'correct' | 'wrong' | 'skipped'>('all');
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const items = entry.reviewItems || [];
  const totalQ = entry.totalQuestions ?? entry.total;
  const correctCount = entry.correctCount ?? entry.score;
  const skippedCount = entry.skippedCount ?? items.filter((i) => i.isSkipped).length;
  const wrongCount = entry.wrongCount ?? Math.max(0, totalQ - correctCount - skippedCount);
  const avg = entry.averagePercent ?? (totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0);
  const grade = entry.grade || computeQuizGrade(avg);
  const certEligible = Boolean(entry.certificateEarned || (avg >= getLevelPassThreshold() && totalQ >= 20));

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'wrong') return !item.isCorrect && !item.isSkipped;
      if (filter === 'skipped') return item.isSkipped;
      return true;
    });
  }, [items, filter]);

  const handleExportPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    try {
      await exportAttemptPdf(entry, isEn);
    } finally {
      setIsExportingPdf(false);
    }
  };

  return (
    <div className={`space-y-4 sm:space-y-5 ${isEn ? 'font-english' : 'font-khmer'}`}>
      {/* Top Review Header */}
      <div className="bg-gradient-to-r from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-900 rounded-3xl p-4 sm:p-6 text-slate-900 dark:text-white border border-indigo-200/90 dark:border-indigo-800/70 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            id="btn-review-back-to-history"
            onClick={onBackToHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-bold text-slate-800 dark:text-slate-100 transition cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? 'Back to Test History' : 'ត្រឡប់ទៅប្រវត្តិធ្វើតេស្ត'}</span>
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              id="btn-review-export-pdf"
              onClick={handleExportPdf}
              disabled={isExportingPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-bold text-slate-800 dark:text-slate-100 transition cursor-pointer shadow-2xs disabled:opacity-60"
            >
              {isExportingPdf ? (
                <Loader2 className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 animate-spin" />
              ) : (
                <FileText className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
              )}
              <span>{isEn ? 'Export PDF' : 'ទាញយក PDF'}</span>
            </button>

            <button
              type="button"
              onClick={() => exportAttemptCsv(entry)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-xs font-bold text-slate-800 dark:text-slate-100 transition cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{isEn ? 'Export CSV' : 'ទាញយក CSV'}</span>
            </button>

            {certEligible && onOpenCertificate && (
              <button
                type="button"
                onClick={() => onOpenCertificate(entry.level)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>{isEn ? 'View Certificate' : 'មើលវិញ្ញាបនបត្រ'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onTakeQuizAgain}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:hover:bg-indigo-500 text-white text-xs font-bold transition cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>{isEn ? 'New Quiz' : 'ធ្វើតេស្តថ្មី'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              {isEn ? 'Review Questions & Answers' : 'ពិនិត្យមើលសំណួរ និងចម្លើយ'}
            </h2>
            <p className="text-xs sm:text-sm text-indigo-700 dark:text-indigo-200 mt-1">
              {entry.title || (isEn ? 'Standardized Quiz' : 'តេស្តស្តង់ដារ')} • {entry.level.toUpperCase()} • {formatHistoryDateTime(entry.date)}
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-3 shrink-0">
            <div className="bg-white/95 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-center shadow-2xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">{isEn ? 'Score' : 'ពិន្ទុ'}</div>
              <div className="text-sm sm:text-base font-black font-mono tabular-nums text-slate-900 dark:text-white">{entry.score}/{totalQ}</div>
            </div>
            <div className="bg-white/95 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-center shadow-2xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">{isEn ? 'Average' : 'មធ្យម'}</div>
              <div className="text-sm sm:text-base font-black font-mono tabular-nums text-emerald-600 dark:text-emerald-400">{avg}%</div>
            </div>
            <div className="bg-white/95 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-center shadow-2xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">{isEn ? 'Grade' : 'និទ្ទេស'}</div>
              <div className="text-sm sm:text-base font-black font-mono text-amber-600 dark:text-amber-300">{grade}</div>
            </div>
            <div className="bg-white/95 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-center shadow-2xs">
              <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">{isEn ? 'Duration' : 'រយៈពេល'}</div>
              <div className="text-sm sm:text-base font-black font-mono tabular-nums text-indigo-600 dark:text-indigo-300">{formatDurationCompact(entry.durationSeconds)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-1.5 p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl flex-wrap shadow-2xs">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
            filter === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          {isEn ? `All (${items.length})` : `ទាំងអស់ (${items.length})`}
        </button>
        <button
          type="button"
          onClick={() => setFilter('correct')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center gap-1 ${
            filter === 'correct' ? 'bg-emerald-600 text-white' : 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-slate-800'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{isEn ? `Correct (${correctCount})` : `ត្រឹមត្រូវ (${correctCount})`}</span>
        </button>
        <button
          type="button"
          onClick={() => setFilter('wrong')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center gap-1 ${
            filter === 'wrong' ? 'bg-rose-600 text-white' : 'text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-slate-800'
          }`}
        >
          <XCircle className="w-3.5 h-3.5" />
          <span>{isEn ? `Wrong (${wrongCount})` : `ខុស (${wrongCount})`}</span>
        </button>
        <button
          type="button"
          onClick={() => setFilter('skipped')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center gap-1 ${
            filter === 'skipped' ? 'bg-amber-600 text-white' : 'text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-slate-800'
          }`}
        >
          <SkipForward className="w-3.5 h-3.5" />
          <span>{isEn ? `Skipped (${skippedCount})` : `រំលង (${skippedCount})`}</span>
        </button>
      </div>

      {/* Question-by-Question Review List */}
      <div className="space-y-4">
        {filteredItems.map((item) => {
          const statusBadge = item.isCorrect ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? '✓ Correct' : '✓ ត្រឹមត្រូវ'}</span>
            </span>
          ) : item.isSkipped ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300 text-xs font-extrabold">
              <HelpCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? '— Skipped' : '— រំលង'}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-700 dark:text-rose-300 text-xs font-extrabold">
              <XCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{isEn ? '✕ Wrong' : '✕ ខុស'}</span>
            </span>
          );

          const speechText = (item.audioText || item.promptEn || '')
            .replace(/[\u1780-\u17FF]+/g, '')
            .split('/')[0]
            .trim();

          return (
            <div
              key={`${item.questionId}-${item.questionNumber}`}
              id={`review-question-card-${item.questionNumber}`}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-4 sm:p-5 shadow-xs space-y-3.5"
            >
              {/* Question Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black font-mono">
                    Q{item.questionNumber}
                  </span>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-mono font-bold tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                    <span>{formatDurationCompact(item.timeSpentSeconds)}</span>
                  </span>

                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold tabular-nums border ${
                      item.points > 0
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    +{item.points} {item.points === 1 ? 'pt' : 'pts'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {statusBadge}
                  {speechText && (
                    <button
                      type="button"
                      onClick={() => speakEnglish(speechText, speechRate)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition cursor-pointer"
                      title={isEn ? 'Listen to question' : 'ស្តាប់សំណួរ'}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Prompt */}
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {item.promptEn}
                </h3>
                {!isEn && item.promptKh && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-khmer">
                    {item.promptKh}
                  </p>
                )}
              </div>

              {/* Options or Fill-in-the-blank comparison */}
              {item.type === 'fill-blank' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div
                    className={`p-3 rounded-xl border-2 text-xs flex items-center justify-between gap-2 ${
                      item.isCorrect
                        ? 'border-dashed border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100'
                        : item.isSkipped
                        ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100'
                        : 'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-100'
                    }`}
                  >
                    <div>
                      <div className="text-[11px] font-bold opacity-80">
                        {isEn ? 'Your Answer' : 'ចម្លើយរបស់អ្នក'}
                      </div>
                      <div className="text-sm font-mono font-bold mt-0.5">
                        {item.isSkipped ? (isEn ? '(Skipped)' : '(បានរំលង)') : item.selectedOptionId}
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                        item.isCorrect
                          ? 'bg-emerald-600 text-white'
                          : item.isSkipped
                          ? 'bg-amber-600 text-white'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {item.isCorrect
                        ? isEn
                          ? '✓ Correct'
                          : '✓ ត្រឹមត្រូវ'
                        : item.isSkipped
                        ? isEn
                          ? 'Skipped'
                          : 'រំលង'
                        : isEn
                        ? '✕ Your Answer'
                        : '✕ របស់អ្នក'}
                    </span>
                  </div>

                  {!item.isCorrect && (
                    <div className="p-3 rounded-xl border-2 border-dashed border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 text-xs flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                          {isEn ? 'Correct Answer' : 'ចម្លើយត្រឹមត្រូវ'}
                        </div>
                        <div className="text-sm font-mono font-bold mt-0.5">
                          {item.correctTextAnswer || item.options[0]?.text || ''}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-black uppercase shrink-0">
                        {isEn ? '✓ Correct' : '✓ ត្រឹមត្រូវ'}
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {item.options.map((opt, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const isTrueCorrect = opt.id === item.correctOptionId;
                    const isStudentChoice = opt.id === item.selectedOptionId;
                    const isStudentWrongChoice = isStudentChoice && !isTrueCorrect;

                    let boxClass =
                      'border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200';
                    if (isTrueCorrect) {
                      boxClass =
                        'border-2 border-dashed border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-semibold';
                    } else if (isStudentWrongChoice) {
                      boxClass =
                        'border-2 border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-100 font-semibold';
                    }

                    return (
                      <div
                        key={opt.id}
                        className={`p-3 rounded-xl text-xs flex items-center justify-between gap-2 ${boxClass}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-[11px] shrink-0 ${
                              isTrueCorrect
                                ? 'bg-emerald-600 text-white'
                                : isStudentWrongChoice
                                ? 'bg-rose-600 text-white'
                                : 'bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-xs sm:text-sm break-words leading-snug">
                            {opt.text}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {isStudentWrongChoice && (
                            <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-black whitespace-nowrap">
                              {isEn ? '✕ Your Answer' : '✕ របស់អ្នក'}
                            </span>
                          )}
                          {isTrueCorrect && (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-black whitespace-nowrap">
                              {isStudentChoice
                                ? isEn
                                  ? '✓ Correct • Your Answer'
                                  : '✓ ត្រឹមត្រូវ • របស់អ្នក'
                                : isEn
                                ? '✓ Correct'
                                : '✓ ត្រឹមត្រូវ'}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Explanation */}
              {(item.explanationEn || (!isEn && item.explanationKh)) && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
                    <Info className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>{isEn ? 'Explanation' : 'ការពន្យល់លម្អិត'}</span>
                  </div>
                  {!isEn && item.explanationKh && (
                    <p className="text-slate-700 dark:text-slate-300 font-khmer pl-5 leading-relaxed">
                      {item.explanationKh}
                    </p>
                  )}
                  {item.explanationEn && (
                    <p className="text-slate-600 dark:text-slate-300 pl-5 leading-relaxed">
                      {item.explanationEn}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {filteredItems.length === 0 && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center text-xs text-slate-500 dark:text-slate-400">
            {isEn ? 'No questions match this filter.' : 'មិនមានសំណួរត្រូវនឹងចម្រោះនេះទេ។'}
          </div>
        )}
      </div>
    </div>
  );
};
