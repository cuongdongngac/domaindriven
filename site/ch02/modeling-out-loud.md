---
title: "Modeling Out Loud"
description: "Mô hình hóa thành lời"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ngôn ngữ phổ quát (ubiquitous language)</span><span class=\"nav-en\">UBIQUITOUS LANGUAGE</span></span>"
  link: "/ch02/ubiquitous-language"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Một đội ngũ, một ngôn ngữ</span><span class=\"nav-en\">One Team, One Language</span></span>"
  link: "/ch02/one-team-one-language"
---

<BiHeading anchor="modeling-out-loud" en="Modeling Out Loud" vi="Mô hình hóa thành lời" />

<Parallel>
<template #en>

The detachment of speech from other forms of communication is a particularly great loss because we humans have a genius for spoken language. Unfortunately, when people speak, they usually don't use the language of the domain model.

</template>
<template #vi>

Việc tách lời nói khỏi các hình thức giao tiếp khác là một tổn thất đặc biệt lớn, bởi loài người chúng ta vốn có thiên tài về ngôn ngữ nói. Đáng tiếc, khi người ta nói, họ thường không dùng ngôn ngữ của domain model.

</template>
</Parallel>

<Parallel>
<template #en>

That statement may not ring true for you initially, and indeed there are exceptions. But the next time you attend a requirements or design discussion, really listen. You'll hear descriptions of features in business jargon or layman's versions of the jargon. You'll hear talk about technical artifacts and concrete functionality. Sure, you'll hear terms from the domain model; obvious nouns in the common language from the business jargon will typically be coded as objects, and so those terms will tend to be mentioned. But do you hear phrases that could even remotely be described in terms of relationships and interactions in your current domain model?

</template>
<template #vi>

Lời phát biểu ấy thoạt đầu có thể chưa đúng với trải nghiệm của bạn, và đích thực vẫn có ngoại lệ. Nhưng lần sau khi bạn dự một buổi bàn yêu cầu hay bàn thiết kế, hãy thực sự lắng nghe. Bạn sẽ nghe những mô tả tính năng bằng biệt ngữ nghiệp vụ, hoặc phiên bản dân dã của biệt ngữ ấy. Bạn sẽ nghe chuyện về các sản phẩm kỹ thuật và chức năng cụ thể. Dĩ nhiên bạn cũng nghe được vài thuật ngữ của domain model; những danh từ hiển nhiên trong ngôn ngữ chung từ biệt ngữ nghiệp vụ thường được code hóa thành đối tượng, nên các thuật ngữ đó dễ được nhắc tới. Nhưng bạn có nghe được cụm từ nào mà dù rất khoan dung cũng mô tả được theo quan hệ và tương tác trong domain model hiện tại của mình không?

</template>
</Parallel>

<Parallel>
<template #en>

One of the best ways to refine a model is to explore with speech, trying out loud various constructs from possible model variations. Rough edges are easy to hear.

</template>
<template #vi>

Một trong những cách tốt nhất để tinh chỉnh model là thăm dò bằng lời nói, thử thành tiếng các cấu trúc khác nhau từ những biến thể model có thể có. Những chỗ gồ ghề rất dễ lọt tai.

</template>
</Parallel>

<Parallel>
<template #en>

- "If we give the Routing Service an origin, destination, and arrival time, it can look up the stops the cargo will have to make and, well . . . stick them in the database." (vague and technical)
- "The origin, destination, and so on . . . it all feeds into the Routing Service, and we get back an Itinerary that has everything we need in it." (more complete, but verbose)
- "A Routing Service finds an Itinerary that satisfies a Route Specification." (concise)

</template>
<template #vi>

- "Nếu đưa cho Routing Service một điểm đi, điểm đến và giờ đến, nó có thể tra những chặng dừng mà lô hàng sẽ phải đi qua, rồi thì… nhét chúng vào database." (mơ hồ và kỹ thuật)
- "Điểm đi, điểm đến v.v… tất cả đổ vào Routing Service, và ta nhận về một Itinerary chứa đủ mọi thứ ta cần." (đầy đủ hơn, nhưng dài dòng)
- "Một Routing Service tìm một Itinerary thỏa mãn một Route Specification." (ngắn gọn)

</template>
</Parallel>

<Parallel>
<template #en>

It is vital that we play around with words and phrases, harnessing our linguistic abilities to the modeling effort, just as it is vital to engage our visual/spatial reasoning by sketching diagrams. Just as we employ our analytical abilities with methodical analysis and design, and that mysterious "feel" of the code. These ways of thinking complement each other, and it takes all of them to find useful models and designs. Of all of these, experimenting with language is most often overlooked. (Part III of this book will delve into this discovery process and show this interplay in several dialogs.)

</template>
<template #vi>

Thiết yếu rằng chúng ta cứ nghịch chữ và cụm từ, kéo theo chính năng lực ngôn ngữ của mình phục vụ việc mô hình hóa, cũng như thiết yếu là huy động năng lực suy luận thị giác/không gian bằng cách phác sơ đồ. Cũng như ta vận dụng năng lực phân tích bằng phân tích và thiết kế có phương pháp, cùng thứ "giác quan" bí ẩn của code. Những lối tư duy này bổ túc cho nhau, và phải có đủ cả mới tìm ra model và thiết kế hữu dụng. Trong tất cả, thí nghiệm với ngôn ngữ là thứ hay bị bỏ quên nhất. (Phần III của sách sẽ đào sâu tiến trình khám phá này và cho thấy sự tương tác ấy trong vài đoạn đối thoại.)

</template>
</Parallel>

<Parallel>
<template #en>

In fact, our brains seem to be somewhat specialized for dealing with complexity in spoken language (one good treatment for laymen, like myself, is The Language Instinct, by Steven Pinker [Pinker 1994]). For example, when people of different language backgrounds come together for commerce, if they don't have a common language they invent one, called a pidgin. The pidgin is not as comprehensive as the speakers' original languages, but it is suited to the task at hand. When people are talking, they naturally discover differences in interpretation and the meaning of their words, and they naturally resolve those differences. They find rough spots in the language and smooth them out.

</template>
<template #vi>

Thực ra, bộ não chúng ta dường như có phần chuyên hóa cho việc xử lý độ phức tạp trong ngôn ngữ nói (một cuốn sách khá hay cho người ngoài ngành như tôi là *The Language Instinct* của Steven Pinker [Pinker 1994]). Chẳng hạn, khi những người khác gốc ngôn ngữ hội nhau để buôn bán, nếu họ không có ngôn ngữ chung họ sẽ chế ra một thứ, gọi là pidgin. Pidgin không toàn diện như các ngôn ngữ gốc của người nói, nhưng nó vừa vặn với công việc trước mắt. Khi con người trò chuyện, họ tự nhiên phát hiện khác biệt trong cách diễn giải và nghĩa của từ ngữ mình dùng, rồi tự nhiên hòa giải những khác biệt ấy. Họ tìm ra chỗ ráp thô trong ngôn ngữ và làm phẳng chúng.

</template>
</Parallel>

<Parallel>
<template #en>

Once I took an intensive Spanish class in college. The rule in the classroom was that not a word of English could be spoken. At first, it was frustrating. It felt very unnatural, and required a lot of selfdiscipline. But eventually my classmates and I broke through to a level of fluency that we could never have reached through exercises on paper.

</template>
<template #vi>

Có lần tôi học một lớp tiếng Tây Ban Nha tăng cường ở đại học. Luật trong lớp là không được thốt một chữ tiếng Anh nào. Lúc đầu thật bực bội. Cảm giác rất gượng ép, và đòi hỏi nhiều kỷ luật tự thân. Nhưng cuối cùng bạn học cùng tôi đã xuyên thủng tới một mức trôi chảy mà không bài tập trên giấy nào mang lại nổi.

</template>
</Parallel>

<Parallel>
<template #en>

As we use the UBIQUITOUS LANGUAGE of the domain model in discussions-especially discussions in which developers and domain experts hash out scenarios and requirements-we become more fluent in the language and teach each other its nuances. We naturally come to share the language that we speak in a way that never happens with diagrams and documents.

</template>
<template #vi>

Cứ thế, khi ta dùng ngôn ngữ phổ quát của domain model trong các buổi thảo luận — nhất là những buổi mà lập trình viên và chuyên gia domain mổ xẻ từng kịch bản và yêu cầu — ta ngày càng trôi chảy trong thứ ngôn ngữ ấy và dạy nhau từng sắc thái của nó. Chúng ta tự nhiên cùng chia sẻ ngôn ngữ mình nói theo một cách mà sơ đồ lẫn tài liệu không bao giờ đạt được.

</template>
</Parallel>

<Parallel>
<template #en>

Bringing about a UBIQUITOUS LANGUAGE on a software project is easier said than done, and we have to fully employ our natural talents to pull it off. Just as humans' visual and spatial capabilities let us convey and process information rapidly in graphical overviews, we can exploit our innate talent for grammatical, meaningful language to drive model development.

</template>
<template #vi>

Kiến tạo một ngôn ngữ phổ quát trên dự án phần mềm thì nói dễ hơn làm, và ta phải huy động hết thiên năng tự nhiên mới làm nổi. Cũng như năng lực thị giác và không gian của con người cho phép truyền đạt và xử lý thông tin nhanh trong các bản đồ tổng quan hình ảnh, ta có thể khai thác thiên bẩm về ngôn ngữ có văn pháp, có nghĩa để dẫn dắt sự phát triển của model.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore, as an addendum to the UBIQUITOUS LANGUAGE pattern:

</template>
<template #vi>

Vì vậy, như một phần phụ chú cho pattern UBIQUITOUS LANGUAGE:

</template>
</Parallel>

<Parallel>
<template #en>

Play with the model as you talk about the system. Describe scenarios out loud using the elements and interactions of the model, combining concepts in ways allowed by the model. Find easier ways to say what you need to say, and then take those new ideas back down to the diagrams and code.

</template>
<template #vi>

Hãy chơi cùng model khi nói về hệ thống. Diễn tả từng kịch bản thành tiếng dùng đúng các phần tử và tương tác của model, kết hợp khái niệm theo những cách model cho phép. Tìm cách nói dễ hơn cho điều cần nói, rồi mang những ý mới ấy quay về lại sơ đồ và code.

</template>
</Parallel>
