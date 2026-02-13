'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare, Search, Paperclip, Send,
  Check, CheckCheck, Phone, Video, MoreVertical,
  Image as ImageIcon, FileText, Smile,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassInput } from '@/components/atoms/glass-input';
import { GradientText } from '@/components/atoms/gradient-text';
import { Badge } from '@/components/atoms/badge';
import { Avatar } from '@/components/atoms/avatar';

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'file' | 'image';
  fileName?: string;
}

interface Conversation {
  id: string;
  name: string;
  role: string;
  isOnline: boolean;
  lastMessage: string;
  lastTime: string;
  unreadCount: number;
  messages: Message[];
}

const conversations: Conversation[] = [
  {
    id: 'conv-1',
    name: '이준혁',
    role: '포뮬레이션 전문가',
    isOnline: true,
    lastMessage: '네, 비건 세럼 포뮬라 초안을 내일까지 보내드리겠습니다.',
    lastTime: '14:32',
    unreadCount: 2,
    messages: [
      {
        id: 'm1',
        senderId: 'me',
        text: '이준혁 전문가님, 비건 세럼 프로젝트 관련해서 진행 상황이 궁금합니다.',
        timestamp: '14:10',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm2',
        senderId: 'conv-1',
        text: '안녕하세요! 현재 히알루론산 + 나이아신아마이드 조합으로 테스트 중입니다. 안정성 테스트가 거의 끝났어요.',
        timestamp: '14:15',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm3',
        senderId: 'me',
        text: '좋습니다! 혹시 포뮬라 초안은 언제쯤 받아볼 수 있을까요?',
        timestamp: '14:20',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm4',
        senderId: 'conv-1',
        text: '금일 중으로 안정성 테스트 결과를 첨부해서 보내드릴게요.',
        timestamp: '14:25',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm4-file',
        senderId: 'conv-1',
        text: '',
        timestamp: '14:28',
        status: 'read',
        type: 'file',
        fileName: '비건세럼_안정성테스트_v2.pdf',
      },
      {
        id: 'm5',
        senderId: 'me',
        text: '감사합니다! 확인 후 피드백 드리겠습니다.',
        timestamp: '14:30',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm6',
        senderId: 'conv-1',
        text: '네, 비건 세럼 포뮬라 초안을 내일까지 보내드리겠습니다.',
        timestamp: '14:32',
        status: 'delivered',
        type: 'text',
      },
    ],
  },
  {
    id: 'conv-2',
    name: '박민지',
    role: '패키지 디자인 전문가',
    isOnline: true,
    lastMessage: '시안 3개 준비했습니다. 확인 부탁드립니다!',
    lastTime: '12:45',
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        senderId: 'conv-2',
        text: '안녕하세요! 클린뷰티 브랜드 패키지 디자인 시안을 작업했습니다.',
        timestamp: '11:30',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm2',
        senderId: 'me',
        text: '좋습니다! 컨셉은 어떤 방향인가요?',
        timestamp: '11:45',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm3',
        senderId: 'conv-2',
        text: '미니멀 + 자연 소재 느낌으로 3가지 방향을 잡았어요. 1) 매트 화이트 + 골드 포인트 2) 크라프트 지 + 그린 3) 투명 + 민트 조합입니다.',
        timestamp: '12:00',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm3-img',
        senderId: 'conv-2',
        text: '',
        timestamp: '12:05',
        status: 'read',
        type: 'image',
        fileName: '패키지_시안_v1.png',
      },
      {
        id: 'm4',
        senderId: 'conv-2',
        text: '시안 3개 준비했습니다. 확인 부탁드립니다!',
        timestamp: '12:45',
        status: 'delivered',
        type: 'text',
      },
    ],
  },
  {
    id: 'conv-3',
    name: '정하늘',
    role: '규제 컨설턴트',
    isOnline: false,
    lastMessage: 'FDA 라벨링 검토가 완료되었습니다. 2건의 수정 사항이 있습니다.',
    lastTime: '어제',
    unreadCount: 0,
    messages: [
      {
        id: 'm1',
        senderId: 'me',
        text: '정하늘 컨설턴트님, FDA 라벨링 검토 진행 상황 공유 부탁드립니다.',
        timestamp: '어제 15:00',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm2',
        senderId: 'conv-3',
        text: 'FDA 라벨링 검토가 완료되었습니다. 2건의 수정 사항이 있습니다.',
        timestamp: '어제 17:30',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm3',
        senderId: 'conv-3',
        text: '1) "주름 개선" 문구를 "Helps minimize the appearance of fine lines"로 변경 필요\n2) Active Ingredients 섹션 순서 조정이 필요합니다.',
        timestamp: '어제 17:31',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm3-file',
        senderId: 'conv-3',
        text: '',
        timestamp: '어제 17:32',
        status: 'read',
        type: 'file',
        fileName: 'FDA_라벨링_검토리포트.pdf',
      },
      {
        id: 'm4',
        senderId: 'me',
        text: '확인했습니다. 수정 사항 반영 후 다시 보내드리겠습니다. 감사합니다!',
        timestamp: '어제 18:00',
        status: 'read',
        type: 'text',
      },
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function MessagesPage() {
  const [activeConversation, setActiveConversation] = useState<string>(conversations[0].id);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [allConversations, setAllConversations] = useState(conversations);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const active = allConversations.find((c) => c.id === activeConversation);

  const filteredConversations = allConversations.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation, allConversations]);

  const handleSend = () => {
    if (!messageInput.trim() || !active) return;
    const newMessage: Message = {
      id: `m-${Date.now()}`,
      senderId: 'me',
      text: messageInput,
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      type: 'text',
    };
    setAllConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation
          ? { ...c, messages: [...c.messages, newMessage], lastMessage: messageInput, lastTime: '방금' }
          : c
      )
    );
    setMessageInput('');
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <h1
            className="text-2xl font-bold text-cream-900 dark:text-cream-100"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}
          >
            <GradientText variant="emerald">메시지</GradientText>
          </h1>
        </div>
      </motion.div>

      {/* Chat Container */}
      <motion.div variants={item}>
        <GlassCard level="card" padding="none" className="overflow-hidden">
          <div className="flex h-[calc(100vh-220px)] min-h-[500px]">
            {/* Conversation List - Left Sidebar */}
            <div className="w-[340px] border-r border-[var(--border-color)] flex flex-col shrink-0">
              {/* Search */}
              <div className="p-4 border-b border-[var(--border-color)]">
                <GlassInput
                  placeholder="대화 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  icon={<Search className="w-4 h-4" />}
                />
              </div>

              {/* Conversation Items */}
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => {
                      setActiveConversation(conv.id);
                      setAllConversations((prev) =>
                        prev.map((c) => (c.id === conv.id ? { ...c, unreadCount: 0 } : c))
                      );
                    }}
                    className={cn(
                      'w-full flex items-start gap-3 p-4 text-left transition-colors',
                      'hover:bg-cream-200/30 dark:hover:bg-dark-700/30',
                      activeConversation === conv.id && 'bg-emerald-50/50 dark:bg-emerald-900/10 border-r-2 border-emerald-500',
                    )}
                  >
                    <Avatar
                      name={conv.name}
                      size="md"
                      showStatus
                      isOnline={conv.isOnline}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-sm font-semibold text-cream-900 dark:text-cream-100 truncate">
                          {conv.name}
                        </span>
                        <span className="text-[11px] text-cream-500 shrink-0 ml-2">
                          {conv.lastTime}
                        </span>
                      </div>
                      <p className="text-xs text-cream-500 mb-0.5">{conv.role}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-cream-600 dark:text-cream-400 truncate pr-2">
                          {conv.lastMessage}
                        </p>
                        {conv.unreadCount > 0 && (
                          <span className="shrink-0 w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center">
                            {conv.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area - Right */}
            {active ? (
              <div className="flex-1 flex flex-col min-w-0">
                {/* Chat Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-color)]">
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={active.name}
                      size="md"
                      showStatus
                      isOnline={active.isOnline}
                    />
                    <div>
                      <p className="text-sm font-semibold text-cream-900 dark:text-cream-100">
                        {active.name}
                      </p>
                      <p className="text-xs text-cream-500">
                        {active.role} {active.isOnline ? '- 온라인' : '- 오프라인'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-cream-500 hover:bg-cream-200/50 dark:hover:bg-dark-700/50 transition-colors"
                      aria-label="음성 통화"
                    >
                      <Phone className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-cream-500 hover:bg-cream-200/50 dark:hover:bg-dark-700/50 transition-colors"
                      aria-label="영상 통화"
                    >
                      <Video className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-cream-500 hover:bg-cream-200/50 dark:hover:bg-dark-700/50 transition-colors"
                      aria-label="더보기"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {active.messages.map((msg) => {
                    const isMine = msg.senderId === 'me';
                    return (
                      <div
                        key={msg.id}
                        className={cn('flex', isMine ? 'justify-end' : 'justify-start')}
                      >
                        <div className={cn('flex items-end gap-2 max-w-[70%]', isMine && 'flex-row-reverse')}>
                          {!isMine && (
                            <Avatar name={active.name} size="xs" className="mb-1" />
                          )}
                          <div>
                            {/* File message */}
                            {msg.type === 'file' && (
                              <div
                                className={cn(
                                  'rounded-2xl px-4 py-3 flex items-center gap-3',
                                  isMine
                                    ? 'bg-emerald-600 text-white rounded-br-md'
                                    : 'glass-subtle text-cream-900 dark:text-cream-100 rounded-bl-md',
                                )}
                              >
                                <div className={cn(
                                  'w-9 h-9 rounded-lg flex items-center justify-center shrink-0',
                                  isMine ? 'bg-emerald-500' : 'bg-cream-200 dark:bg-dark-700',
                                )}>
                                  <FileText className={cn('w-4 h-4', isMine ? 'text-white' : 'text-cream-600')} />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-sm font-medium truncate">{msg.fileName}</p>
                                  <p className={cn('text-xs', isMine ? 'text-emerald-200' : 'text-cream-500')}>
                                    PDF 파일
                                  </p>
                                </div>
                              </div>
                            )}

                            {/* Image message */}
                            {msg.type === 'image' && (
                              <div
                                className={cn(
                                  'rounded-2xl px-4 py-3 flex items-center gap-3',
                                  isMine
                                    ? 'bg-emerald-600 text-white rounded-br-md'
                                    : 'glass-subtle text-cream-900 dark:text-cream-100 rounded-bl-md',
                                )}
                              >
                                <div className={cn(
                                  'w-9 h-9 rounded-lg flex items-center justify-center shrink-0',
                                  isMine ? 'bg-emerald-500' : 'bg-cream-200 dark:bg-dark-700',
                                )}>
                                  <ImageIcon className={cn('w-4 h-4', isMine ? 'text-white' : 'text-cream-600')} />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-sm font-medium truncate">{msg.fileName}</p>
                                  <p className={cn('text-xs', isMine ? 'text-emerald-200' : 'text-cream-500')}>
                                    이미지 파일
                                  </p>
                                </div>
                              </div>
                            )}

                            {/* Text message */}
                            {msg.type === 'text' && (
                              <div
                                className={cn(
                                  'rounded-2xl px-4 py-2.5',
                                  isMine
                                    ? 'bg-emerald-600 text-white rounded-br-md'
                                    : 'glass-subtle text-cream-900 dark:text-cream-100 rounded-bl-md',
                                )}
                              >
                                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                              </div>
                            )}

                            {/* Timestamp + status */}
                            <div className={cn(
                              'flex items-center gap-1 mt-1 px-1',
                              isMine ? 'justify-end' : 'justify-start',
                            )}>
                              <span className="text-[10px] text-cream-500">{msg.timestamp}</span>
                              {isMine && (
                                msg.status === 'read' ? (
                                  <CheckCheck className="w-3 h-3 text-emerald-500" />
                                ) : msg.status === 'delivered' ? (
                                  <CheckCheck className="w-3 h-3 text-cream-400" />
                                ) : (
                                  <Check className="w-3 h-3 text-cream-400" />
                                )
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Bar */}
                <div className="px-6 py-4 border-t border-[var(--border-color)]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-cream-500 hover:bg-cream-200/50 dark:hover:bg-dark-700/50 transition-colors shrink-0"
                      aria-label="파일 첨부"
                    >
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                          }
                        }}
                        placeholder="메시지를 입력하세요..."
                        className={cn(
                          'w-full h-11 rounded-xl px-4 pr-10 text-sm',
                          'glass-subtle',
                          'text-cream-900 dark:text-cream-100',
                          'placeholder:text-cream-500',
                          'focus:outline-none focus:ring-2 focus:ring-emerald-500/30',
                          'transition-all duration-200',
                        )}
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-cream-400 hover:text-cream-600 transition-colors"
                        aria-label="이모지"
                      >
                        <Smile className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={handleSend}
                      disabled={!messageInput.trim()}
                      className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 shrink-0',
                        messageInput.trim()
                          ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-600/20'
                          : 'bg-cream-200 dark:bg-dark-700 text-cream-400 cursor-not-allowed',
                      )}
                      aria-label="전송"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-cream-500">
                <div className="text-center">
                  <MessageSquare className="w-12 h-12 mx-auto mb-3 text-cream-300" />
                  <p className="text-sm">대화를 선택하세요</p>
                </div>
              </div>
            )}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
