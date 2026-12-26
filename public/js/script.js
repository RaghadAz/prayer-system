let collectedAnswers = {};

const questionSets = {
    default: [
        { id: 'm1', text: 'صلاة الفجر', options: ['حاضر', 'قضاء', ' - '] },
        { id: 'm2', text: 'صلاة الظهر', options: ['حاضر', 'قضاء', ' - '] },
        { id: 'm3', text: 'صلاة العصر', options: ['حاضر', 'قضاء', ' - '] },
        { id: 'm4', text: 'صلاة المغرب', options: ['حاضر', 'قضاء', ' - '] },
        { id: 'm5', text: 'صلاة العشاء', options: ['حاضر', 'قضاء', ' - '] },

        { id: 'm6', text: 'سنة الفجر', options: ['ركعتين', ' - '] },
        { id: 'm7', text: 'سنة الظهر القبلية', options: [ 'ركعتين', ' - '] },
        { id: 'm8', text: 'سنة الظهر البعدية', options: [ 'ركعتين', ' - '] },
        { id: 'm9', text: 'سنة العصر', options: [ 'ركعتين', ' - '] },
        { id: 'm10', text: 'سنة المغرب', options: ['ركعتين', ' - '] },
        { id: 'm11', text: 'سنة العشاء', options: ['ركعتين', ' - '] },

        // { id: 'm12', text: 'الضحى', options: ['6 ركعات أو أكثر', '4 ركعات', 'ركعتين', 'لم أصلها'] },
        // { id: 'm13', text: 'الأوابين', options: ['6 ركعات أو أكثر', '4 ركعات', 'ركعتين', 'لم أصلها'] },
        // { id: 'm14', text: 'قيام الليل', options: ['6 ركعات أو أكثر', '4 ركعات', 'ركعتين', 'لم أصلها'] },
        // { id: 'm15', text: 'الوتر', options: ['3 ركعات', 'ركعة', 'لم أصله'] },

        // { id: 'm16', text: 'تلاوة القرآن الكريم', options: ['أكثر من جزء', '10-20 صفحة', '1-10 صفحات', '0'] },
        { id: 'm12', text: '(حفظ/سماع) القرآن الكريم', options: [ 'نص صفحة', '2 اية','1 اية'] },

        { id: 'm13', text: 'بر الوالدين', options: ['جيد','وسط','ضعيف'] },
        // { id: 'm19', text: 'بر الأب', options: ['10','7-9','4-6','1-3'] },

        // { id: 'm20', text: 'الورد الصباحي', options: ['تم', '——'] },
        // { id: 'm21', text: 'الورد المسائي', options: ['تم', '——'] },

        { id: 'm14', text: 'ساعات الدراسة', options: ['3-5 ساعات','ساعة-ساعتين','أقل من ساعة','0'] },
        // { id: 'm23', text: 'الوقت الضائع', options: ['0','أقل من ساعة','ساعة-ساعتين','3-5 ساعات','أكثر من 6 ساعات'] },

        { id: 'm15', text: 'عمل منزلي', options: ['تم', ' — '] },
        { id: 'm16', text: 'وقت النوم ', options: ['9-10', '11-12'] },
        // { id: 'm26', text: 'إحياء السنة الأسبوعية', options: ['تم', '——'] }
        { id: 'm17', text: 'ارسال رسالة تذكير بملئ البرنامج على المجموعة', options: ['تم ارسال رسالة لطيفة', '-'] },



    ],

    alternate: [
        { id: 'm1', text: 'استغفار فرض الفجر', options: ['50','10','0'] },
        { id: 'm2', text: 'استغفار فرض الظهر', options:  ['50','10','0'] },
        { id: 'm3', text: 'استغفار فرض العصر', options:  ['50','10','0'] },
        { id: 'm4', text: 'استغفار فرض المغرب', options:  ['50','10','0'] },
        { id: 'm5', text: 'استغفار فرض العشاء', options:  ['50','10','0'] },

        { id: 'm6', text: 'الصلاة على النبي لسنة الفجر', options:  ['50','10','0'] },
        { id: 'm7', text: 'الصلاة على النبي لسنة الظهر القبلية', options:  ['50','10','0'] },
        { id: 'm8', text: 'الصلاة على النبي لسنة الظهر البعدية', options:  ['50','10','0'] },
        { id: 'm9', text: 'الصلاة على النبي لسنة العصر', options:  ['50','10','0'] },
        { id: 'm10', text: 'الصلاة على النبي لسنة المغرب', options:  ['50','10','0'] },
        { id: 'm11', text: 'الصلاة على النبي لسنة العشاء', options:  ['50','10','0'] },

        // { id: 'm12', text: 'تسبيحات الضحى', options: ['250','150-200','100-150','1-100','0'] },
        // { id: 'm13', text: 'تسبيحات الأوابين', options: ['200-250','150-200','100-150','1-100','0'] },
        // { id: 'm14', text: 'تسبيحات قيام الليل', options: ['200-250','150-200','100-150','1-100','0'] },
        // { id: 'm15', text: 'تسبيحات الوتر', options: ['200-250','150-200','100-150','1-100','0'] },

        { id: 'm12', text: 'حفظ الحديث النبوي الشريف', options: ['2-5 أحاديث','1 حديث','0'] },

        { id: 'm13', text: 'بر الوالدين', options: ['جيد','وسط','ضعيف'] },
        // { id: 'm19', text: 'بر الأب', options: ['10','7-9','4-6','1-3'] },

        // { id: 'm20', text: 'الورد الصباحي', options: ['تم', '——'] },
        // { id: 'm21', text: 'الورد المسائي', options: ['تم', '——'] },

        { id: 'm14', text: 'ساعات الدراسة', options: ['3-5 ساعات','ساعة-ساعتين','أقل من ساعة','0'] },
        // { id: 'm23', text: 'الوقت الضائع', options: ['0','أقل من ساعة','ساعة-ساعتين','3-5 ساعات','أكثر من 6 ساعات'] },

        { id: 'm15', text: 'عمل منزلي', options: ['تم', ' — '] },
        { id: 'm16', text: 'وقت النوم ', options: ['9-10', '11-12'] },
        // { id: 'm26', text: 'إحياء السنة الأسبوعية', options: ['تم', '——'] }
                { id: 'm17', text: 'ارسال رسالة تذكير بملئ البرنامج على المجموعة', options: ['تم ارسال رسالة لطيفة', '-'] },

    ],
    teacher2: [
        { id: 't1', text: 'صلاة الفجر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        { id: 't2', text: 'صلاة الظهر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        { id: 't3', text: 'صلاة العصر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        { id: 't4', text: 'صلاة المغرب', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        { id: 't5', text: 'صلاة العشاء', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },

        { id: 't6', text: 'سنة الفجر', options: ['ركعتين', ' - '] },
        { id: 't7', text: 'سنة الظهر القبلية', options: [ 'ركعتين', ' - '] },
        { id: 't8', text: 'سنة الظهر البعدية', options: [ 'ركعتين', ' - '] },
        { id: 't9', text: 'سنة العصر', options: [ '4 ركعات','ركعتين', ' - '] },
        { id: 't10', text: 'سنة المغرب', options: ['ركعتين', ' - '] },
        { id: 't11', text: 'سنة العشاء', options: ['ركعتين', ' - '] },

        { id: 't12', text: 'الضحى', options: ['4 ركعات أو أكثر', 'ركعتين', ' - '] },
        { id: 't13', text: 'الأوابين', options: ['4 ركعات أو أكثر', 'ركعتين', ' - '] },
        { id: 't14', text: 'قيام الليل', options: ['4 ركعات', 'ركعتين', ' - '] },
        { id: 't15', text: 'الوتر', options: ['3 ركعات', ' - '] },
        { id: 't16', text: 'تهجد', options: ['نصف ساعة','ربع ساعة', ' - '] },

        { id: 't17', text: 'تلاوة القرآن الكريم', options: ['جزء', '10 صفحة', '5 صفحات', ' - '] },
        { id: 't18', text: 'حفظ القرآن الكريم', options: [  'صفحة او اكثر','نص صفحة',' - '] },

        { id: 't19', text: 'بر الوالدين', options: ['جيد','وسط','ضعيف'] },

        { id: 't20', text: 'الورد الصباحي', options: ['تم', ' — '] },
        { id: 't21', text: 'الورد المسائي', options: ['تم', ' — '] },

        { id: 't22', text: 'ساعات الدراسة', options: ['اكثر من 6','4-6 ساعات','2-3 ساعات','أقل من ساعة','0'] },
        { id: 't23', text: 'قراءة للجامعيات ', options: ['اكثر من 2 ساعة','ساعة 2','ساعة','نصف ساعة','0'] },

        { id: 't24', text: 'عمل منزلي', options: ['تم', ' — '] },
        { id: 't25', text: 'سورة الملك', options: ['تم', ' — '] },
        { id: 't26', text: 'سورة الواقعة', options: ['تم', ' — '] }




],
 alternate2: [
        { id: 't1', text: 'استغفار فرض الفجر', options: ['200','100','0'] },
        { id: 't2', text: 'استغفار فرض الظهر', options:  ['200','100','0'] },
        { id: 't3', text: 'استغفار فرض العصر', options:  ['200','100','0'] },
        { id: 't4', text: 'استغفار فرض المغرب', options:  ['200','100','0'] },
        { id: 't5', text: 'استغفار فرض العشاء', options:  ['200','100','0'] },

        { id: 't6', text: 'الصلاة على النبي لسنة الفجر', options:  ['200','100','0'] },
        { id: 't7', text: 'الصلاة على النبي لسنة الظهر القبلية', options:  ['200','100','0'] },
        { id: 't8', text: 'الصلاة على النبي لسنة الظهر البعدية', options:  ['200','100','0'] },
        { id: 't9', text: 'الصلاة على النبي لسنة العصر', options:  ['200','100','0'] },
        { id: 't10', text: 'الصلاة على النبي لسنة المغرب', options:  ['200','100','0'] },
        { id: 't11', text: 'الصلاة على النبي لسنة العشاء', options:  ['200','100','0'] },

        { id: 't12', text: 'تسبيحات الضحى', options: ['250','150-200','100-150','1-100','0'] },
        { id: 't13', text: 'تسبيحات الأوابين', options: ['250','150-200','100-150','1-100','0'] },
        { id: 't14', text: 'تسبيحات قيام الليل', options: ['250','150-200','100-150','1-100','0'] },
        { id: 't15', text: 'تسبيحات الوتر', options: ['250','150-200','100-150','1-100','0'] },

        { id: 't16', text: 'حفظ الحديث النبوي الشريف', options: ['5 أحاديث او اكثر','2-4 أحاديث','1 حديث'] },

        { id: 't18', text: 'بر الوالدين', options: ['جيد','وسط','ضعيف'] },
        { id: 't19', text: 'تهجد', options: ['نصف ساعة','ربع ساعة',' - '] },

        { id: 't20', text: 'الورد الصباحي', options: ['تم', ' — '] },
        { id: 't21', text: 'الورد المسائي', options: ['تم', ' — '] },

        { id: 't22', text: 'ساعات الدراسة', options: ['اكثر من 6','4-6 ساعات','2-3 ساعات','أقل من ساعة','0'] },
        { id: 't23', text: 'قراءة للجامعيات ', options: ['اكثر من 2 ساعة','ساعة 2','ساعة','نصف ساعة','0'] },

        { id: 't24', text: 'عمل منزلي', options: ['تم', ' — '] },
     ],
      teacher3: [
        // { id: 't1', text: 'صلاة الفجر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        // { id: 't2', text: 'صلاة الظهر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        // { id: 't3', text: 'صلاة العصر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        // { id: 't4', text: 'صلاة المغرب', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        // { id: 't5', text: 'صلاة العشاء', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },

        // { id: 't6', text: 'سنة الفجر', options: ['ركعتين', ' - '] },
        // { id: 't7', text: 'سنة الظهر القبلية', options: [ '4 ركعات','ركعتين', ' - '] },
        // { id: 't8', text: 'سنة الظهر البعدية', options: [ '4 ركعات','ركعتين', ' - '] },
        // { id: 't9', text: 'سنة العصر', options: [ '4 ركعات','ركعتين', ' - '] },
        // { id: 't10', text: 'سنة المغرب', options: ['ركعتين', ' - '] },
        // { id: 't11', text: 'سنة العشاء', options: ['ركعتين', ' - '] },

        // { id: 't12', text: 'الضحى', options: ['اكثر','4 ركعات', 'ركعتين'] },
        // { id: 't13', text: 'الأوابين', options: ['اكثر','4 ركعات', 'ركعتين'] },
        // { id: 't14', text: 'قيام الليل', options: ['اكثر','4 ركعات', 'ركعتين'] },
        // { id: 't15', text: 'الوتر', options: ['3 ركعات', ' - '] },
        // { id: 't16', text: 'تهجد', options: ['ساعة او اكثر','نص-1 ساعة','نصف ساعة','ربع ساعة'] },

        // { id: 't17', text: 'تلاوة القرآن الكريم', options: ['اكثر','1-2 جزء','جزء', '10 صفحة'] },
        // { id: 't18', text: 'حفظ القرآن الكريم', options: [  'اكثر','صفحة','نص صفحة'] },

        // { id: 't19', text: 'بر الوالدين', options: ['جيد','وسط','ضعيف'] },

        // { id: 't20', text: 'الورد الصباحي', options: ['تم', ' — '] },
        // { id: 't21', text: 'الورد المسائي', options: ['تم', ' — '] },

        // // { id: 't22', text: 'ساعات الدراسة او العمل', options: ['اكثر من 6','4-6 ساعات','2-3 ساعات','أقل من ساعة','0'] },
        // // { id: 't23', text: 'قراءة  ', options: ['اكثر من 2 ساعة','ساعة 2','ساعة','نصف ساعة','0'] },

        // { id: 't22', text: 'عمل منزلي', options: ['تم', ' — '] },
        // { id: 't23', text: 'سورة الملك', options: ['تم', ' — '] },
        // { id: 't24', text: 'سورة يس', options: ['تم', ' — '] }


     { id: 't1', text: 'صلاة الفجر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        { id: 't2', text: 'صلاة الظهر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        { id: 't3', text: 'صلاة العصر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        { id: 't4', text: 'صلاة المغرب', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
        { id: 't5', text: 'صلاة العشاء', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },

        { id: 't6', text: 'سنن', options: ['18','8-14',' 6-2 ', ' - '] },
        { id: 't7', text: 'الضحى', options: ['6ركعات او اكثر','4 ركعات', 'ركعتين'] },
        { id: 't8', text: 'الأوابين', options: ['6ركعات او اكثر','4 ركعات', 'ركعتين'] },
        { id: 't9', text: 'قيام الليل', options: ['6ركعات او اكثر','4 ركعات', 'ركعتين'] },
        { id: 't10', text: 'الوتر', options: ['3 ركعات', ' - '] },
        { id: 't11', text: 'تهجد', options: ['ساعة او اكثر','نص-1 ساعة','نصف ساعة','ربع ساعة'] },

        { id: 't12', text: 'تلاوة القرآن الكريم', options: ['اكثر','1-2 جزء','جزء', '10 صفحة'] },
        { id: 't13', text: 'حفظ القرآن الكريم', options: [  'اكثر','صفحة','نص صفحة'] },

        { id: 't14', text: 'بر الوالدين', options: ['جيد','وسط','ضعيف'] },

        { id: 't15', text: 'استغفار ', options: [ ' اقل من 2000 ','2500', ' اكثر من 2500 '] },
        { id: 't16', text: 'صيام ', options: ['تم', ' — '] },


],
 alternate3: [
        { id: 't1', text: 'استغفار فرض الفجر', options: ['200','100','0'] },
        { id: 't2', text: 'استغفار فرض الظهر', options:  ['200','100','0'] },
        { id: 't3', text: 'استغفار فرض العصر', options:  ['200','100','0'] },
        { id: 't4', text: 'استغفار فرض المغرب', options:  ['200','100','0'] },
        { id: 't5', text: 'استغفار فرض العشاء', options:  ['200','100','0'] },

        { id: 't6', text: 'الصلاة على النبي لسنة الفجر', options:  ['200','100','0'] },
        { id: 't7', text: 'الصلاة على النبي لسنة الظهر القبلية', options:  ['200','100','0'] },
        { id: 't8', text: 'الصلاة على النبي لسنة الظهر البعدية', options:  ['200','100','0'] },
        { id: 't9', text: 'الصلاة على النبي لسنة العصر', options:  ['200','100','0'] },
        { id: 't10', text: 'الصلاة على النبي لسنة المغرب', options:  ['200','100','0'] },
        { id: 't11', text: 'الصلاة على النبي لسنة العشاء', options:  ['200','100','0'] },

        { id: 't12', text: 'تسبيحات الضحى', options: ['250','150-200','100-150','1-100','0'] },
        { id: 't13', text: 'تسبيحات الأوابين', options: ['250','150-200','100-150','1-100','0'] },
        { id: 't14', text: 'تسبيحات قيام الليل', options: ['250','150-200','100-150','1-100','0'] },
        { id: 't15', text: 'تسبيحات الوتر', options: ['250','150-200','100-150','1-100','0'] },

        { id: 't16', text: 'حفظ الحديث النبوي الشريف', options: ['5 أحاديث او اكثر','2-4 أحاديث','1 حديث'] },

        { id: 't18', text: 'بر الوالدين', options: ['جيد','وسط','ضعيف'] },
        { id: 't19', text: 'تهجد', options:  ['ساعة او اكثر','نص-1 ساعة','نصف ساعة','ربع ساعة']  },

        { id: 't20', text: 'الورد الصباحي', options: ['تم', ' — '] },
        { id: 't21', text: 'الورد المسائي', options: ['تم', ' — '] },

        // { id: 't22', text: 'ساعات الدراسة', options: ['اكثر من 6','4-6 ساعات','2-3 ساعات','أقل من ساعة','0'] },
        // { id: 't23', text: 'قراءة  ', options: ['اكثر من 2 ساعة','ساعة 2','ساعة','نصف ساعة','0'] },

        { id: 't15', text: 'استغفار ', options: [' اقل من 2000 ','2500', ' اكثر من 2500 '] },
     ],

//      teacherRajab:[
//          { id: 't1', text: 'صلاة الفجر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
//         { id: 't2', text: 'صلاة الظهر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
//         { id: 't3', text: 'صلاة العصر', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
//         { id: 't4', text: 'صلاة المغرب', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },
//         { id: 't5', text: 'صلاة العشاء', options: ['اول الوقت', 'نصف الوقت', 'اخر الوقت'] },

//         { id: 't6', text: 'سنن', options: ['18','8-14',' 6-2 ', ' - '] },
//         { id: 't7', text: 'الضحى', options: ['6ركعات او اكثر','4 ركعات', 'ركعتين'] },
//         { id: 't8', text: 'الأوابين', options: ['6ركعات او اكثر','4 ركعات', 'ركعتين'] },
//         { id: 't9', text: 'قيام الليل', options: ['6ركعات او اكثر','4 ركعات', 'ركعتين'] },
//         { id: 't10', text: 'الوتر', options: ['3 ركعات', ' - '] },
//         { id: 't11', text: 'تهجد', options: ['ساعة او اكثر','نص-1 ساعة','نصف ساعة','ربع ساعة'] },

//         { id: 't12', text: 'تلاوة القرآن الكريم', options: ['اكثر','1-2 جزء','جزء', '10 صفحة'] },
//         { id: 't13', text: 'حفظ القرآن الكريم', options: [  'اكثر','صفحة','نص صفحة'] },

//         { id: 't14', text: 'بر الوالدين', options: ['جيد','وسط','ضعيف'] },

//         { id: 't15', text: 'استغفار ', options: [, ' اقل من 2000 ''2500', ' اكثر من 2500 '] },
//         { id: 't16', text: 'صيام ', options: ['تم', ' — '] },




// ],
//  alternateRajab: [
//         { id: 't1', text: 'استغفار فرض الفجر', options: ['200','100','0'] },
//         { id: 't2', text: 'استغفار فرض الظهر', options:  ['200','100','0'] },
//         { id: 't3', text: 'استغفار فرض العصر', options:  ['200','100','0'] },
//         { id: 't4', text: 'استغفار فرض المغرب', options:  ['200','100','0'] },
//         { id: 't5', text: 'استغفار فرض العشاء', options:  ['200','100','0'] },

//         { id: 't6', text: 'الصلاة على النبي لسنة الفجر', options:  ['200','100','0'] },
//         { id: 't7', text: 'الصلاة على النبي لسنة الظهر القبلية', options:  ['200','100','0'] },
//         { id: 't8', text: 'الصلاة على النبي لسنة الظهر البعدية', options:  ['200','100','0'] },
//         { id: 't9', text: 'الصلاة على النبي لسنة العصر', options:  ['200','100','0'] },
//         { id: 't10', text: 'الصلاة على النبي لسنة المغرب', options:  ['200','100','0'] },
//         { id: 't11', text: 'الصلاة على النبي لسنة العشاء', options:  ['200','100','0'] },

//         { id: 't12', text: 'تسبيحات الضحى', options: ['250','150-200','100-150','1-100','0'] },
//         { id: 't13', text: 'تسبيحات الأوابين', options: ['250','150-200','100-150','1-100','0'] },
//         { id: 't14', text: 'تسبيحات قيام الليل', options: ['250','150-200','100-150','1-100','0'] },
//         { id: 't15', text: 'تسبيحات الوتر', options: ['250','150-200','100-150','1-100','0'] },

//         { id: 't16', text: 'حفظ الحديث النبوي الشريف', options: ['5 أحاديث او اكثر','2-4 أحاديث','1 حديث'] },

//         { id: 't18', text: 'بر الوالدين', options: ['جيد','وسط','ضعيف'] },
//         { id: 't19', text: 'تهجد', options:  ['ساعة او اكثر','نص-1 ساعة','نصف ساعة','ربع ساعة']  },

//         { id: 't20', text: 'الورد الصباحي', options: ['تم', ' — '] },
//         { id: 't21', text: 'الورد المسائي', options: ['تم', ' — '] },

//         // { id: 't22', text: 'ساعات الدراسة', options: ['اكثر من 6','4-6 ساعات','2-3 ساعات','أقل من ساعة','0'] },
//         // { id: 't23', text: 'قراءة  ', options: ['اكثر من 2 ساعة','ساعة 2','ساعة','نصف ساعة','0'] },

//         { id: 't22', text: 'عمل منزلي', options: ['تم', ' — '] },


//      ],

};



 document.addEventListener("DOMContentLoaded", function() {
      const ua = navigator.userAgent || "";
      if (ua.includes('wv') || ua.includes('PrayerSystemApp')) {
          const box = document.getElementById('appDownloadBox');
          if (box) {
              box.style.setProperty('display', 'none', 'important');
          }
      }
  });


document.addEventListener('DOMContentLoaded', function () {

    let collectedAnswers = {};

    const container = document.getElementById('questionContainer');
    const toggle = document.getElementById('questionToggle');
    const saveBtn = document.getElementById('saveProgramBtn');

  function getActiveSetName() {
        const teacherId = typeof currentTeacherId !== 'undefined' ? currentTeacherId : 1;

        if(Number(teacherId) == 1){
            return toggle.checked ? 'alternate' : 'default';
        }
        if (Number(teacherId) == 2) {
            return toggle.checked ? 'alternate2' : 'teacher2';
        }
         else {
            return toggle.checked ? 'alternate3' : 'teacher3';
        }

}

    function renderQuestions() {
        const activeSet = questionSets[getActiveSetName()];
        container.innerHTML = '';

        activeSet.forEach((question, index) => {
            const fieldset = document.createElement('fieldset');
            fieldset.className = 'question-card';

            const legend = document.createElement('legend');
            legend.textContent = `${index + 1}. ${question.text}`;
            fieldset.appendChild(legend);

            const row = document.createElement('div');
            row.className = 'flowers-row';

            question.options.forEach((labelText, i) => {
                const value = (i + 1).toString();

                const input = document.createElement('input');
                input.type = 'radio';
                input.name = question.id;
                input.value = value;
                input.id = `${question.id}_${value}`;

                const label = document.createElement('label');
                label.className = 'flower-label';
                label.setAttribute('for', input.id);

                const img = document.createElement('img');
                img.className = 'flower-img';
                img.src = '/stylingtools/unchecked.svg';

                const caption = document.createElement('div');
                caption.className = 'flower-caption';
                caption.textContent = labelText;

                label.appendChild(img);
                label.appendChild(caption);

                const wrap = document.createElement('div');
                wrap.className = 'flower-wrapper';
                wrap.appendChild(input);
                wrap.appendChild(label);

                row.appendChild(wrap);
            });

            fieldset.appendChild(row);
            container.appendChild(fieldset);
        });

        attachRadioListeners();
    }

    function attachRadioListeners() {
        container.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', function () {
                const qid = this.name;
                const index = parseInt(this.value) - 1;

                const activeSet = questionSets[getActiveSetName()];
                const question = activeSet.find(q => q.id === qid);
                const answerText = question.options[index];

                collectedAnswers[qid] = answerText;

                updateFlowersForQuestion(qid);
            });
        });
    }

    function updateFlowersForQuestion(qid) {
        const radios = container.querySelectorAll(`input[name="${qid}"]`);

        radios.forEach(radio => {
            const wrap = radio.closest('.flower-wrapper');
            const img = wrap.querySelector('.flower-img');
            const caption = wrap.querySelector('.flower-caption');

            if (radio.checked) {
                img.src = '/stylingtools/checked.svg';
                caption.style.fontWeight = '800';
                caption.style.opacity = '1';
            } else {
                img.src = '/stylingtools/unchecked.svg';
                caption.style.fontWeight = '600';
                caption.style.opacity = '0.7';
            }
        });
    }

    toggle.addEventListener('change', renderQuestions);

    toggle.checked = false;
renderQuestions();

fetch(getTodayAnswersUrl)
    .then(res => res.json())
    .then(saved => {
        for (let qid in saved) {
            const answerText = saved[qid];
if (!answerText) continue;
          const activeSetName = (typeof getActiveSetName === 'function') ? getActiveSetName() : 'default';
            const activeSet = questionSets[activeSetName];

            let question = activeSet ? activeSet.find(q => q.id === qid) : null;
            if (!question) {
                for (let setName in questionSets) {
                    question = questionSets[setName].find(q => q.id === qid);
                    if (question) break;
                }
            }
            if (!question) continue;

            const index = question.options.indexOf(answerText);
            if (index === -1) continue;

            const value = (index + 1).toString();
            const radio = document.getElementById(`${qid}_${value}`);

            if (radio) {
                radio.checked = true;
                collectedAnswers[qid] = answerText;
            }
        }

        for (let qid in saved) {
            updateFlowersForQuestion(qid);
        }
    });



    saveBtn.addEventListener('click', function () {

        const payload = {
            setName: getActiveSetName(),
            answers: collectedAnswers
        };

        fetch('/student/daily-program/save', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
            },
            body: JSON.stringify(payload)
        })
        .then(res => res.json())
       .then(data => {
    pinkAlert("تم الحفظ بنجاح", "تم");
})
      .catch(() => {
    pinkAlert("حدث خطأ أثناء الحفظ، حاول مرة ثانية", "تنبيه");
});

    });

});
(function () {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches
        || window.navigator.standalone === true;

    const isAppView = /Flutter|wv|Android.*Version\/[\d.]+/i.test(navigator.userAgent);

    if (isStandalone || isAppView) {
        document.querySelectorAll('#download-btn, a[href*="kh.apk"]').forEach(el => {
            el.remove();
        });
    }
})();
