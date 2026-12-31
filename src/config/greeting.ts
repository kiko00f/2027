export interface GreetingScene {
  id: 'letter' | 'wishes' | 'doctor' | 'future' | 'smile' | 'pause'
  title: string
  paragraphs: string[]
  highlights?: string[]
  motif: 'letter' | 'roses' | 'doctor' | 'path' | 'smile' | 'pause'
  ornament?: string
}

interface GreetingConfig {
  recipient: string
  year: string
  openingTitle: string
  openingInvitation: string
  openButton: string
  continueButton: string
  scenes: GreetingScene[]
  finalMessage: string
  finaleEnglish: string
  replayButton: string
  musicOn: string
  musicOff: string
  musicSource: string
}

export const greeting: GreetingConfig = {
  recipient: 'فاطمة',
  year: '2027',
  openingTitle: 'إلى أجمل خانم لدينا...',
  openingInvitation: 'ببداية سنة جديدة، الج هذي الهدية الصغيرة 🎀',
  openButton: 'افتحي هديتج ♡',
  continueButton: 'كمّلي الرسالة ♡',
  scenes: [
    {
      id: 'letter',
      title: 'ببداية السنة الجديدة',
      paragraphs: [
        'ويه آخر لحظات هذي السنة، حبّينا نتركلج كلمات تشبه الأثر الجميل اللي تتركينه بأيامنه.',
      ],
      motif: 'letter',
    },
    {
      id: 'wishes',
      title: 'أمنيات من القلب',
      paragraphs: [
        'نتمنالج سنة جديدة مليانة فرح، وراحة بال، وتحقيق أمنيات.',
      ],
      highlights: ['مليانة فرح', 'راحة بال', 'تحقيق أمنيات'],
      motif: 'roses',
    },
    {
      id: 'doctor',
      title: 'حلمج يكبر كل سنة',
      paragraphs: [
        'نتمنالج سنة تنختم بيها كل الأحزان، وسنة نشوفج بيها دكتورة مجتهدة، مستمرة بحلمج إلى أن تتخرجين. 🩺🌸',
      ],
      highlights: ['كل الأحزان', 'دكتورة مجتهدة'],
      motif: 'doctor',
    },
    {
      id: 'future',
      title: 'وين ما تخطين',
      paragraphs: [
        'نتمنالج الخير بكل خطوة تخطينها، وتنفتح الج أبواب الخير وين ما تروحين، مو بس بهذي السنة، لا... بكل السنين.',
      ],
      highlights: ['أبواب الخير'],
      motif: 'path',
    },
    {
      id: 'smile',
      title: 'بعنوانج',
      paragraphs: [
        'وأمنيتي لهذي السنة الجديدة، واللي راح تكون بعنوانج:',
        'نتمنى نستمر بشوفة ضحكتج مرسومة على وجهج، وما تضيع، مثل ما نعرفها. 🎀',
      ],
      highlights: ['ضحكتج'],
      motif: 'smile',
    },
    {
      id: 'pause',
      title: 'وتدرين شغلة؟',
      paragraphs: [
        'بعض الأشخاص يضيفون للأيام العادية معنى أجمل...',
        'وأنتي من هذول اليتركون أثر ما ينسى.',
      ],
      highlights: ['معنى أجمل', 'أثر ما ينسى'],
      motif: 'pause',
    },
  ],
  finalMessage: 'كل عام وأنتي بخير، يل انتي الخير بنفسه بكل لحظة. 🌷',
  finaleEnglish: 'Happy New Year',
  replayButton: 'أعيدي المعايدة ♡',
  musicOn: 'أوقفي الموسيقى',
  musicOff: 'شغّلي الموسيقى',
  musicSource: '',
}
