---
title: "Analysis Patterns Are Knowledge to Draw On"
description: "Analysis Pattern là tri thức để tận dụng"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Góc nhìn vào tiến trình nightly batch</span><span class=\"nav-en\">Insight into the Nightly Batch</span></span>"
  link: "/ch11/insight-into-the-nightly-batch"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 12: Liên kết design pattern với mô hình</span><span class=\"nav-en\">Chapter 12: Relating Design Patterns to the Model</span></span>"
  link: "/ch12/chapter-intro"
---

<BiHeading anchor="analysis-patterns-are-knowledge-to-draw-on" en="Analysis Patterns Are Knowledge to Draw On" vi="Analysis Pattern là tri thức để tận dụng" />

<Parallel>
<template #en>

When you are lucky enough to have an analysis pattern, it hardly ever is the answer to your particular needs. Yet it offers valuable leads in your investigation, and it provides cleanly abstracted vocabulary. It should also give you guidance about implementation consequences that will save you pain down the road.

</template>
<template #vi>

Khi may mắn có được một analysis pattern, nó hầu như không bao giờ là câu trả lời trọn vẹn cho nhu cầu cụ thể của bạn. Nhưng nó cho những manh mối quý giá trong cuộc điều tra, và cung cấp vốn từ đã được trừu tượng hóa sạch sẽ. Nó cũng phải cho bạn chỉ dẫn về các hệ quả cài đặt, giúp bạn đỡ đau đầu về sau.

</template>
</Parallel>

<Parallel>
<template #en>

All this feeds into the dynamo of knowledge crunching and refactoring toward deeper insight and stimulates development. The result often resembles the form documented in the analysis pattern, but adapted to circumstances. Sometimes the result doesn't even obviously relate to the analysis pattern itself, yet was stimulated by the insights from the pattern.

</template>
<template #vi>

Tất cả những điều đó đổ vào cỗ máy kiến tạo của việc chắt lọc tri thức và tái cấu trúc hướng tới hiểu biết sâu hơn, và kích thích sự phát triển. Kết quả thường giống dạng được ghi lại trong analysis pattern, nhưng đã điều chỉnh theo hoàn cảnh. Đôi khi kết quả thậm chí không còn liên hệ rõ ràng với chính analysis pattern, nhưng đã được thôi thúc bởi những hiểu biết từ pattern.

</template>
</Parallel>

<Parallel>
<template #en>

There is one kind of change you should avoid. When you use a term from a well-known analysis pattern, take care to keep the basic concept it designates intact, however much the superficial form might change. There are two reasons for this. First, the pattern may embed understanding that will help you avoid problems. Second, and more important, your UBIQUITOUS LANGUAGE is enhanced when it includes terms that are widely understood or at least well explained. If your model definitions change through the natural evolution of the model, take the trouble to change the names too.

</template>
<template #vi>

Có một kiểu thay đổi bạn nên tránh. Khi dùng một thuật ngữ của một analysis pattern nổi tiếng, hãy cẩn thận giữ nguyên khái niệm cơ bản mà nó đặt tên, dù hình thức bề ngoài có đổi bao nhiêu. Có hai lý do. Thứ nhất, pattern có thể chứa sẵn sự hiểu biết giúp bạn tránh vấp. Thứ hai, quan trọng hơn, UBIQUITOUS LANGUAGE của bạn được tăng cường khi nó chứa những thuật ngữ được hiểu rộng rãi hoặc ít nhất được giải thích rõ. Nếu định nghĩa trong model của bạn thay đổi theo tiến trình tự nhiên của model, hãy chịu khó đổi cả tên.

</template>
</Parallel>

<Parallel>
<template #en>

Quite a lot of object models have been written about, some specialized for one kind of application in one industry and some quite general. Most of them provide the seed of an idea, but only a few have captured the reasoning behind the choices and the consequences that follow, which are the most useful parts of an analysis pattern. More of these refined analysis patterns would be valuable, to help save us from reinventing the wheel again and again. I'd be surprised ever to see a comprehensive catalog, but industry-specific catalogs might arise. And patterns for some domains that cross many applications could be widely shared.

</template>
<template #vi>

Đã có khá nhiều object model được viết về, một số chuyên cho một loại ứng dụng trong một ngành, một số khá tổng quát. Phần lớn chỉ là hạt giống của một ý tưởng, nhưng chỉ ít trong số đó ghi lại được lý luận đứng sau các lựa chọn và các hệ quả kéo theo — vốn là những phần hữu ích nhất của một analysis pattern. Nhiều analysis pattern tinh chế như thế sẽ có giá trị, giúp ta khỏi phải phát minh lại bánh xe hết lần này đến lần khác. Tôi sẽ ngạc nhiên nếu thấy một danh mục toàn diện, nhưng các danh mục theo ngành có thể xuất hiện. Và các pattern cho một số domain xuyên suốt nhiều ứng dụng có thể được chia sẻ rộng rãi.

</template>
</Parallel>

<Parallel>
<template #en>

This kind of reapplication of organized knowledge is completely different from attempts to reuse code through frameworks or components, except that either could provide the seed of an idea that is not obvious. A model, even a generalized framework, is a complete working whole, while an analysis is a kit of model fragments. Analysis patterns focus on the most critical and difficult decisions and illuminate alternatives and choices. They anticipate downstream consequences that are expensive if you have to discover them for yourself.

</template>
<template #vi>

Kiểu tái sử dụng tri thức có tổ chức này hoàn toàn khác các nỗ lực tái sử dụng code qua framework hay component, trừ một điểm: cả hai đều có thể là hạt giống của một ý tưởng không hiển nhiên. Một model, kể cả một framework đã tổng quát hóa, là một tổng thể hoạt động trọn vẹn, còn một bản phân tích là một bộ các mảnh model. Analysis pattern tập trung vào những quyết định khó và quan trọng nhất, soi sáng các phương án và lựa chọn thay thế. Chúng dự liệu trước những hệ quả muộn — vốn rất tốn kém nếu bạn phải tự mình phát hiện ra.

</template>
</Parallel>



