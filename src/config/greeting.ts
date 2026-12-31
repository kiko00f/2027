export interface GreetingScene {
  id: 'letter' | 'wishes' | 'doctor' | 'future' | 'smile' | 'pause'
  title: string
  paragraphs: string[]
  highlights?: string[]
  motif: 'letter' | 'roses' | 'doctor' | 'path' | 'smile' | 'pause'
  ornament: string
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
        'ويه آخر لحظات هذي السنة، حبّينا نتركلج كلمات تشبه الأثر الجميل اللي تتركتيه بأيامنه.',
      ],
      motif: 'letter',
      ornament: 'وردة صغيرة لكل بداية',
    },
    {
      id: 'wishes',
      title: 'أمنيات من القلب',
      paragraphs: [
        'نتمنالج سنة جديدة مليانة فرح، وراحة بال، وتحقيق أمنيات.',
      ],
      highlights: ['مليانة فرح', 'راحة بال', 'تحقيق أمنيات'],
      motif: 'roses',
      ornament: 'سنة تشبه الأشياء الحلوة اللي تستاهليها',
    },
    {
      id: 'doctor',
      title: 'حلمج يكبر سنة',
      paragraphs: [
        'سنة تنختم بيها كل الأحزان، وسنة نشوفج بيها دكتورة مجتهدة، مستمرة بحلمج إلى أن تتخرجين. 🩺🌸',
      ],
      highlights: ['كل الأحزان', 'دكتورة مجتهدة'],
      motif: 'doctor',
      ornament: 'نؤمن بحلمج، خطوة بخطوة',
    },
    {
      id: 'future',
      title: 'وين ما تخطين',
      paragraphs: [
        'ونتمنالج الخير بكل خطوة تخطينها، وتنفتح الج أبواب الخير وين ما تروحين، مو بس بهذي السنة، لا... بكل السنين.',
      ],
      highlights: ['أبواب الخير'],
      motif: 'path',
      ornament: 'طريقج يزهر بالخير',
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
      ornament: 'أمنية صغيرة، من القلب',
    },
    {
      id: 'pause',
      title: 'وتدرين شغلة؟',
      paragraphs: [
        'بعض الأشخاص يضيفون للأيام العادية معنى أجمل...',
        'وأنتي من هذول اليتركون أثراً ما يُنسى.',
      ],
      highlights: ['معنى أجمل', 'أثراً ما يُنسى'],
      motif: 'pause',
      ornament: 'كلمات تستاهل لحظة هدوء',
    },
  ],
  finalMessage: 'كل عام وأنتِ بخير، يل انتي الخير بنفسه بكل لحظة. 🌷',
  finaleEnglish: 'Happy New Year',
  replayButton: 'أعيدي المعايدة ♡',
  musicOn: 'أوقفي الموسيقى',
  musicOff: 'شغّلي الموسيقى',
  musicSource: '',
}
