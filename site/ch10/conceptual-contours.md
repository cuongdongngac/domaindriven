---
title: "CONCEPTUAL CONTOURS"
description: "Đường bao khái niệm (conceptual contours)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Assertion — khẳng định bất biến</span><span class=\"nav-en\">ASSERTIONS</span></span>"
  link: "/ch10/assertions"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lớp độc lập</span><span class=\"nav-en\">STANDALONE CLASSES</span></span>"
  link: "/ch10/standalone-classes"
---

<BiHeading anchor="conceptual-contours" en="CONCEPTUAL CONTOURS" vi="Đường bao khái niệm (conceptual contours)" />

<Parallel>
<template #en>

Sometimes people chop functionality fine to allow flexible combination. Sometimes they lump it large to encapsulate complexity. Sometimes they seek a consistent granularity, making all classes and operations to a similar scale. These are oversimplifications that don't work well as general rules. But they are motivated by a basic set of problems.

</template>
<template #vi>

Đôi khi người ta chẻ nhỏ chức năng để cho phép tổ hợp linh hoạt. Đôi khi người ta gộp lớn để đóng gói độ phức tạp. Đôi khi người ta tìm một độ hạt nhất quán, đưa mọi class và thao tác về cùng một tầm cỡ. Đó là những sự đơn giản hóa quá mức, chạy không tốt với tư cách quy tắc chung. Nhưng chúng khởi nguồn từ một tập vấn đề căn bản.

</template>
</Parallel>

<Parallel>
<template #en>

When elements of a model or design are embedded in a monolithic construct, their functionality gets duplicated. The external interface doesn't say everything a client might care about. Their meaning is hard to understand, because different concepts are mixed together.

</template>
<template #vi>

Khi các phần tử của model hay thiết kế bị nhúng trong một kiến trúc nguyên khối, chức năng của chúng bị nhân bản. Interface bên ngoài không nói hết những gì client có thể quan tâm. Ý nghĩa của chúng khó hiểu, vì các khái niệm khác nhau bị trộn lẫn vào nhau.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, breaking down classes and methods can pointlessly complicate the client, forcing client objects to understand how tiny pieces fit together. Worse, a concept can be lost completely. Half of a uranium atom is not uranium. And of course, it isn't just grain size that counts, but just where the grain runs.

</template>
<template #vi>

Mặt khác, bẻ nhỏ class và method có thể làm client phức tạp vô ích, buộc các object client phải hiểu mấy mảnh tí hon ghép lại với nhau ra sao. Tệ hơn, một khái niệm có thể mất hoàn toàn. Một nửa nguyên tử uranium không phải uranium. Và dĩ nhiên, không chỉ cỡ hạt mới đáng kể, mà còn là chỗ đường hạt chạy dọc theo đâu.

</template>
</Parallel>

<Parallel>
<template #en>

Cookbook rules don't work. But there is a logical consistency deep in most domains, or else they would not be viable in their own sphere. This is not to say that domains are perfectly consistent, and certainly the ways people talk about them are not consistent. But there is rhyme and reason somewhere, or else modeling would be pointless. Because of this underlying consistency, when we find a model that resonates with some part of the domain, it is more likely to be consistent with other parts that we discover later. Sometimes the new discovery isn't easy for the model to adapt to, in which case we refactor to deeper insight, and hope to conform to the next discovery.

</template>
<template #vi>

Quy tắc kiểu sách nấu ăn không chạy. Nhưng có một sự nhất quán logic sâu trong phần lớn các domain — không thì chúng chẳng khả thi trong chính lĩnh vực của mình. Không phải nói domain nhất quán hoàn hảo, và chắc chắn cách người ta nói về chúng thì không nhất quán. Nhưng đâu đó vẫn có khuôn có phép, không thì mô hình hóa sẽ vô nghĩa. Nhờ sự nhất quán nền tảng ấy, khi ta tìm được một model cộng hưởng với một phần domain, nó nhiều khả năng khớp với những phần khác ta phát hiện sau. Đôi khi phát hiện mới không dễ cho model thích nghi, khi đó ta tái cấu trúc hướng tới hiểu biết sâu hơn, và mong khớp với phát hiện tiếp theo.

</template>
</Parallel>

<Parallel>
<template #en>

This is one reason why repeated refactoring eventually leads to suppleness. The CONCEPTUAL CONTOURS emerge as the code is adapted to newly understood concepts or requirements.

</template>
<template #vi>

Đây là một lý do vì sao tái cấu trúc lặp lại rồi cuối cùng dẫn tới tính mềm dẻo. Các CONCEPTUAL CONTOUR nổi lên khi code được điều chỉnh theo các khái niệm hay yêu cầu mới được hiểu.

</template>
</Parallel>

<Parallel>
<template #en>

The twin fundamentals of high cohesion and low coupling play a role in design at all scales, from individual methods up through classes and MODULES to large-scale structures (see Chapter 16). These two principles apply to concepts as much as to code. To avoid slipping into a mechanistic view of them, temper your technical thinking by frequently touching base with your intuition for the domain. With each decision, ask yourself, "Is this an expedient based on a particular set of relationships in the current model and code, or does it echo some contour of the underlying domain?"

</template>
<template #vi>

Cặp nền tảng — tính gắn kết cao và coupling thấp — giữ vai trò trong thiết kế ở mọi cỡ, từ từng method lên class và MODULE tới các cấu trúc quy mô lớn (xem Chương 16). Hai nguyên tắc này áp cho khái niệm chẳng kém gì cho code. Để khỏi trượt vào cách nhìn máy móc về chúng, hãy cân chỉnh suy nghĩ kỹ thuật bằng cách thường xuyên chạm vào trực giác domain của bạn. Với mỗi quyết định, hãy tự hỏi: "Đây là một phương tiện tình thế dựa trên một tập quan hệ cụ thể trong model và code hiện tại, hay nó vang vọng một đường bao nào đó của domain nền tảng?"

</template>
</Parallel>

<Parallel>
<template #en>

Find the conceptually meaningful unit of functionality, and the resulting design will be both flexible and understandable. For example, if an "addition" of two objects has a coherent meaning in the domain, then implement methods at that level. Don't break the add() into two steps. Don't proceed to the next step within the same operation. On a slightly larger scale, each object should be a single complete concept, a "WHOLE VALUE." 1

</template>
<template #vi>

Hãy tìm đơn vị chức năng có ý nghĩa về khái niệm, và thiết kế thu được sẽ vừa linh hoạt vừa dễ hiểu. Chẳng hạn, nếu "phép cộng" hai object có một nghĩa mạch lạc trong domain, thì hãy cài đặt method ở đúng tầng đó. Đừng bẻ add() thành hai bước. Đừng tiến sang bước kế tiếp trong cùng một thao tác. Ở cỡ hơi lớn hơn, từng object nên là một khái niệm đơn lẻ trọn vẹn — một "WHOLE VALUE". 1

</template>
</Parallel>

<Parallel>
<template #en>

By the same token, there are areas in any domain where detail isn't interesting to the kind of people the software serves. The users of our hypothetical paint mixing application don't add red pigment or blue pigment; they combine complete paints, which contain all three pigments. Clumping things that don't need to be dissected or rearranged avoids clutter and makes it easier to see the elements that really are meant to recombine. If our users' physical equipment allowed individual pigments to be added, the domain would be altered, and the individual pigments might be manipulated. A paint chemist would need still finer control, which would involve a whole other analysis, probably producing a much more detailed model of the makeup of paint than our abstracted pigment color that serves paint mixing. But it is simply irrelevant to anyone involved in the paint mixing application project.

</template>
<template #vi>

Cũng theo tinh thần đó, trong bất kỳ domain nào cũng có những vùng mà chi tiết không thú vị với loại người mà phần mềm phục vụ. Người dùng ứng dụng pha sơn giả định của ta không thêm sắc tố đỏ hay sắc tố xanh; họ tổ hợp các loại sơn trọn vẹn, vốn chứa đủ cả ba sắc tố. Gộp những thứ không cần mổ xẻ hay sắp xếp lại giúp tránh rối và làm dễ thấy những phần tử thật sự cần tổ hợp lại. Nếu thiết bị vật lý của người dùng cho phép thêm từng sắc tố riêng, domain sẽ đổi, và các sắc tố riêng lẻ có thể bị thao tác. Một nhà hóa học sơn cần kiểm soát còn tinh hơn nữa, kéo theo một cuộc phân tích khác hẳn, nhiều khả năng cho ra một model chi tiết hơn nhiều về thành tố của sơn so với pigment color trừu tượng của ta đang phục vụ việc pha sơn. Nhưng nó đơn giản là chẳng liên quan tới bất kỳ ai trong dự án ứng dụng pha sơn.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Vậy nên:

</template>
</Parallel>

<Parallel>
<template #en>

Decompose design elements (operations, interfaces, classes, and AGGREGATES) into cohesive units, taking into consideration your intuition of the important divisions in the domain. Observe the axes of change and stability through successive refactorings and look for the underlying CONCEPTUAL CONTOURS that explain these shearing patterns. Align the model with the consistent aspects of the domain that make it a viable area of knowledge in the first place.

</template>
<template #vi>

Phân rã các phần tử thiết kế (thao tác, interface, class, và AGGREGATE) thành các đơn vị gắn kết, cân nhắc trực giác của bạn về những phân chia quan trọng trong domain. Quan sát các trục thay đổi và ổn định qua những lần tái cấu trúc liên tiếp, và tìm các CONCEPTUAL CONTOUR nền tảng giải thích các mẫu cắt xé này. Canh model theo những khía cạnh nhất quán của domain — thứ vốn làm nó thành một vùng tri thức khả thi ngay từ đầu.

</template>
</Parallel>

<Parallel>
<template #en>

The goal is a simple set of interfaces that combine logically to make sensible statements in the UBIQUITOUS LANGUAGE, and without the distraction and maintenance burden of irrelevant options. This is typically an outcome of refactoring: it's hard to produce up front. But it may never emerge from technically oriented refactoring; it emerges from refactoring toward deeper insight.

</template>
<template #vi>

Mục tiêu là một tập interface đơn giản, kết hợp hợp lý thành những phát biểu hợp lý trong UBIQUITOUS LANGUAGE, không có sự xao nhãng và gánh nặng bảo trì của các lựa chọn thừa. Đây thường là kết quả của tái cấu trúc: khó sản xuất ngay từ đầu. Nhưng nó có thể chẳng bao giờ nổi lên từ tái cấu trúc thuần kỹ thuật; nó nổi lên từ tái cấu trúc hướng tới hiểu biết sâu hơn.

</template>
</Parallel>

<Parallel>
<template #en>

1. The WHOLE VALUE pattern, by Ward Cunningham.

</template>
<template #vi>

1. Pattern WHOLE VALUE, của Ward Cunningham.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 10.11

</template>
<template #vi>

Hình 10.11

</template>
</Parallel>

<Parallel>
<template #en>

Even when the design follows CONCEPTUAL CONTOURS, there will need to be modifications and refactoring. When successive refactoring tends to be localized, not shaking multiple broad concepts of the model, it is an indicator of model fit. Encountering a requirement that forces extensive changes in the breakdown of the objects and methods is a message: Our understanding of the domain needs refinement. It presents an opportunity to deepen the model and make the design more supple.

</template>
<template #vi>

Ngay cả khi thiết kế theo CONCEPTUAL CONTOUR, vẫn sẽ có sửa đổi và tái cấu trúc. Khi các lần tái cấu trúc liên tiếp có khuynh hướng chỉ chạm cục bộ, không lay động nhiều khái niệm rộng của model, đó là dấu hiệu model khớp. Chạm trúng một yêu cầu buộc thay đổi rộng khắp cách phân xé object và method là một thông điệp: sự hiểu biết của ta về domain cần tinh luyện. Nó mở ra cơ hội làm sâu model và làm thiết kế mềm dẻo hơn.

</template>
</Parallel>

<BiHeading anchor="conceptual-contours-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="conceptual-contours-s2" en="The CONTOURS of Accruals" vi="Các đường bao (contour) của Accrual" />

<Parallel>
<template #en>

In Chapter 9, a loan tracking system was refactored based on deeper insight into accounting concepts:

</template>
<template #vi>

Ở Chương 9, một hệ thống theo dõi khoản vay đã được tái cấu trúc dựa trên hiểu biết sâu hơn về các khái niệm kế toán:

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-049.png" alt="illustration" />

<Parallel>
<template #en>

The new model contained only one more object than the old one, yet the partitioning of responsibility had been greatly changed.

</template>
<template #vi>

Model mới chỉ chứa nhiều hơn đúng một object so với model cũ, nhưng cách phân bổ trách nhiệm đã thay đổi rất nhiều.

</template>
</Parallel>

<Parallel>
<template #en>

Schedules, which had been worked out through case logic in the Calculator classes, were exploded into discrete classes for different types of fees and interest. On the other hand, payments of fees and interest, previously kept separate, were lumped together.

</template>
<template #vi>

Các Schedule, trước được giải quyết bằng logic case trong các class Calculator, được tách nổ ra thành các class rời cho từng loại phí và lãi. Ngược lại, các khoản thanh toán phí và lãi, trước kia giữ riêng biệt, được gộp lại với nhau.

</template>
</Parallel>

<Parallel>
<template #en>

Because of the resonance of the newly explicit concepts and the cohesiveness of the Accrual Schedule hierarchy, the developer believed that this model better follows some of the domain's CONCEPTUAL CONTOURS.

</template>
<template #vi>

Nhờ sự cộng hưởng của các khái niệm mới được tường minh hóa và tính gắn kết của hệ thống phân cấp Accrual Schedule, developer tin rằng model này bám theo một số CONCEPTUAL CONTOUR của domain tốt hơn.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-050.png" alt="illustration" />

<Parallel>
<template #en>

The one change the developer could confidently predict was the addition of new Accrual Schedules. Those requirements were already waiting in the wings. So in addition to making existing functionality clearer and simpler, she chose a model that would make it easy to introduce new schedules. But had she found a CONCEPTUAL CONTOUR that will help the domain design change and grow as the application and the business evolve? There can be no guarantees about how a design will handle unanticipated change, but she thought it had improved the odds.

</template>
<template #vi>

Thay đổi duy nhất mà developer dám tự tin đoán trước là việc thêm các Accrual Schedule mới. Những yêu cầu ấy đã chờ sẵn sau cánh gác. Vậy nên ngoài việc làm chức năng sẵn có rõ ràng và đơn giản hơn, cô chọn một model giúp dễ đưa schedule mới vào. Nhưng liệu cô đã tìm được một CONCEPTUAL CONTOUR sẽ giúp thiết kế domain thay đổi và lớn lên cùng sự tiến hóa của ứng dụng và nghiệp vụ? Không thể có bảo đảm về cách một thiết kế gánh thay đổi ngoài dự đoán, nhưng cô nghĩ nó đã cải thiện tỷ lệ cược.

</template>
</Parallel>

<BiHeading anchor="conceptual-contours-s3" en="An Unanticipated Change" vi="Một thay đổi ngoài dự đoán" />

<Parallel>
<template #en>

As the project proceeded, a requirement emerged for detailed rules for handling early and late payments. As she studied the problem, the developer was pleased to see that virtually the same rules applied to payments on interest and to payments on fees. This meant that the new model elements would connect naturally to the single Payment class.

</template>
<template #vi>

Khi dự án tiến triển, một yêu cầu nổi lên về các quy tắc chi tiết cho việc xử lý thanh toán sớm và muộn. Khi nghiên cứu vấn đề, developer vui vẻ thấy gần như cùng một bộ quy tắc áp cho thanh toán lãi và cho thanh toán phí. Điều đó nghĩa là các phần tử model mới nối một cách tự nhiên vào class Payment duy nhất.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="10.12">Figure 10.12</FigRef> This model accommodates adding new kinds of Accrual Schedules.

</template>
<template #vi>

<FigRef figs="10.12">Hình 10.12</FigRef> Model này dung nạp việc thêm các loại Accrual Schedule mới.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="10.13">Figure 10.13</FigRef>

</template>
<template #vi>

<FigRef figs="10.13">Hình 10.13</FigRef>

</template>
</Parallel>

<figure id="fig-10-13" data-figs="10.13">
  <img src="/figs/ch10/fig-10-13.png" alt="Fig. 10.13" />
  <figcaption><strong>Fig. 10.13</strong> <br><strong>Hình 10.13</strong> </figcaption>
</figure>

<Parallel>
<template #en>

The old design would have forced duplication between the two Payment History classes. (This difficulty might have triggered an insight that the Payment class should be shared, leading by another path to a similar model.) This ease of extension did not come because she anticipated the change. Nor did it come because she made a design so versatile it could accommodate any conceivable change. It happened because in the previous refactoring, the design was aligned with underlying concepts of the domain.

</template>
<template #vi>

Thiết kế cũ lẽ ra buộc phải nhân đôi giữa hai class Payment History. (Khó khăn này có thể đã châm ngòi nhận định rằng class Payment nên được chia sẻ, dẫn theo một con đường khác tới một model tương tự.) Sự dễ mở rộng này không đến vì cô đã đoán trước thay đổi. Cũng không đến vì cô tạo một thiết kế đa năng tới mức chứa được mọi thay đổi tưởng tượng nổi. Nó xảy ra vì ở lần tái cấu trúc trước, thiết kế đã được canh theo các khái niệm nền tảng của domain.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<figure id="fig-10-12" data-figs="10.12">
  <img src="/figs/ch10/fig-10-12.png" alt="Fig. 10.12" />
  <figcaption><strong>Fig. 10.12</strong> This model accommodates adding new kinds of Accrual Schedules.<br><strong>Hình 10.12</strong> Model này dung nạp việc thêm các loại Accrual Schedule mới.</figcaption>
</figure>

<Parallel>
<template #en>

INTENTION-REVEALING INTERFACES allow clients to present objects as units of meaning rather than just mechanisms. SIDE-EFFECT-FREE FUNCTIONS and ASSERTIONS make it safe to use those units and make complex combinations. The emergence of CONCEPTUAL CONTOURS stabilizes parts of the model and also makes the units more intuitive to use and combine.

</template>
<template #vi>

INTENTION-REVEALING INTERFACE cho phép client trình bày object như các đơn vị nghĩa, chứ không chỉ như cơ chế. SIDE-EFFECT-FREE FUNCTION và ASSERTION làm an toàn khi dùng những đơn vị ấy và tổ hợp phức tạp. Sự nổi lên của CONCEPTUAL CONTOUR ổn định các phần của model và cũng làm các đơn vị trực giác hơn khi dùng và tổ hợp.

</template>
</Parallel>

<Parallel>
<template #en>

We can still run into conceptual overload when interdependencies force us to think about too many of these things at a time . . . .

</template>
<template #vi>

Ta vẫn có thể vấp quá tải khái niệm khi các phụ thuộc lẫn nhau buộc ta cùng lúc phải nghĩ đến quá nhiều thứ trong số này . . . .

</template>
</Parallel>

