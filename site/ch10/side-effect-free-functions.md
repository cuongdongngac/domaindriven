---
title: "SIDE-EFFECT-FREE FUNCTIONS"
description: "Hàm không có tác dụng phụ"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Giao diện bộc lộ ý định</span><span class=\"nav-en\">INTENTION-REVEALING INTERFACES</span></span>"
  link: "/ch10/intention-revealing-interfaces"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Assertion — khẳng định bất biến</span><span class=\"nav-en\">ASSERTIONS</span></span>"
  link: "/ch10/assertions"
---

<BiHeading anchor="side-effect-free-functions" en="SIDE-EFFECT-FREE FUNCTIONS" vi="Hàm không có tác dụng phụ" />

<Parallel>
<template #en>

Operations can be broadly divided into two categories, commands and queries. Queries obtain information from the system, possibly by simply accessing data in a variable, possibly performing a calculation based on that data. Commands (also known as modifiers) are operations that affect some change to the systems (for a simple example, by setting a variable). In standard English, the term side effect implies an unintended consequence, but in computer science, it means any effect on the state of the system. For our purposes, let's narrow that meaning to any change in the state of the system that will affect future operations.

</template>
<template #vi>

Các thao tác có thể được chia rộng thành hai loại: lệnh và truy vấn. Truy vấn lấy thông tin từ hệ thống, có thể bằng cách đơn giản là truy cập dữ liệu trong một biến, hay thực hiện một phép tính dựa trên dữ liệu đó. Lệnh (còn gọi là modifier) là các thao tác gây ra một thay đổi nào đó trên hệ thống (ví dụ đơn giản: gán giá trị cho một biến). Trong tiếng Anh thông thường, thuật ngữ "side effect" hàm ý một hậu quả ngoài ý muốn, nhưng trong khoa học máy tính, nó có nghĩa là bất kỳ tác động nào lên trạng thái của hệ thống. Với mục đích của chúng ta, hãy thu hẹp ý nghĩa đó lại thành bất kỳ thay đổi nào trong trạng thái của hệ thống sẽ ảnh hưởng đến các thao tác trong tương lai.

</template>
</Parallel>

<Parallel>
<template #en>

Why was the term side effect adopted and applied to quite intentional changes affected by operations? I assume this was based on experience with complex systems. Most operations call on other operations, and those called invoke still other operations. As soon as this arbitrarily deep nesting is involved, it becomes very hard to anticipate all the consequences of invoking an operation. The developer of the client may not have intended the effects of the second-tier and third-tier operations-they've become side effects in every sense of the phrase. Elements of a complex design interact in other ways that are likely to produce the same unpredictability. The use of the term side effect underlines the inevitability of that interaction.

</template>
<template #vi>

Tại sao thuật ngữ "side effect" lại được dùng và áp dụng cho cả những thay đổi hoàn toàn có chủ ý do các thao tác gây ra? Tôi cho rằng điều này xuất phát từ kinh nghiệm làm việc với các hệ thống phức tạp. Hầu hết các thao tác đều gọi đến các thao tác khác, và những thao tác được gọi đó lại gọi thêm các thao tác khác nữa. Ngay khi có sự lồng nhau tùy ý ở độ sâu bất kỳ, việc dự đoán tất cả các hậu quả của việc gọi một thao tác trở nên rất khó khăn. Lập trình viên phía client có thể không hề có ý định tạo ra các tác dụng của các thao tác ở tầng hai và tầng ba—chúng đã trở thành tác dụng phụ theo đúng nghĩa của từ này. Các thành phần của một thiết kế phức tạp tương tác với nhau theo những cách khác cũng có thể tạo ra sự khó đoán tương tự. Việc sử dụng thuật ngữ "tác dụng phụ" nhấn mạnh tính tất yếu của sự tương tác đó.

</template>
</Parallel>

<Parallel>
<template #en>

Interactions of multiple rules or compositions of calculations become extremely difficult to predict. The developer calling an operation must understand its implementation and the implementation of all its delegations in order to anticipate the result. The usefulness of any abstraction of interfaces is limited if the developers are forced to pierce the veil. Without safely predictable abstractions, the developers must limit the combinatory explosion, placing a low ceiling on the richness of behavior that is feasible to build.

</template>
<template #vi>

Sự tương tác của nhiều quy tắc hay sự kết hợp các phép tính trở nên cực kỳ khó dự đoán. Lập trình viên gọi một thao tác phải hiểu cách cài đặt của thao tác đó và cách cài đặt của tất cả các thao tác ủy quyền của nó để dự đoán được kết quả. Tính hữu ích của bất kỳ sự trừu tượng hóa interface nào đều bị hạn chế nếu lập trình viên buộc phải vạch màn nhìn vào bên trong. Nếu không có các trừu tượng hóa có thể dự đoán an toàn, các lập trình viên phải hạn chế tổ hợp bùng nổ, đặt ra một giới hạn trần thấp cho độ phong phú của hành vi mà ta có thể xây dựng.

</template>
</Parallel>

<Parallel>
<template #en>

Operations that return results without producing side effects are called functions. A function can be called multiple times and return the same value each time. A function can call on other functions without worrying about the depth of nesting. Functions are much easier to test than operations that have side effects. For these reasons, functions lower risk.

</template>
<template #vi>

Các thao tác trả về kết quả mà không tạo ra tác dụng phụ được gọi là hàm. Một hàm có thể được gọi nhiều lần và trả về cùng một giá trị mỗi lần. Một hàm có thể gọi các hàm khác mà không cần lo lắng về độ sâu của việc lồng nhau. Hàm dễ kiểm thử hơn nhiều so với các thao tác có tác dụng phụ. Vì những lý do này, hàm giảm thiểu rủi ro.

</template>
</Parallel>

<Parallel>
<template #en>

Obviously, you can't avoid commands in most software systems, but the problem can be mitigated in two ways. First, you can keep the commands and queries strictly segregated in different operations. Ensure that the methods that cause changes do not return domain data and are kept as simple as possible. Perform all queries and calculations in methods that cause no observable side effects (Meyer 1988).

</template>
<template #vi>

Rõ ràng, bạn không thể tránh khỏi các lệnh trong hầu hết các hệ thống phần mềm, nhưng vấn đề này có thể được giảm nhẹ theo hai cách. Thứ nhất, bạn có thể tách biệt nghiêm ngặt các lệnh và truy vấn vào các thao tác khác nhau. Đảm bảo rằng các phương thức gây ra thay đổi không trả về dữ liệu domain và được giữ càng đơn giản càng tốt. Thực hiện tất cả các truy vấn và phép tính trong các phương thức không gây ra tác dụng phụ có thể quan sát được (Meyer 1988).

</template>
</Parallel>

<Parallel>
<template #en>

Second, there are often alternative models and designs that do not call for an existing object to be modified at all. Instead, a new VALUE OBJECT, representing the result of the computation, is created and returned. This is a common technique, which will be illustrated in the example that follows. A VALUE OBJECT can be created in answer to a query, handed off, and forgotten-unlike an ENTITY, whose life cycle is carefully regulated.

</template>
<template #vi>

Thứ hai, thường có các model và thiết kế thay thế không yêu cầu một object hiện có phải bị sửa đổi chút nào. Thay vào đó, một value object mới, đại diện cho kết quả của phép tính, được tạo ra và trả về. Đây là một kỹ thuật phổ biến, sẽ được minh họa trong ví dụ tiếp theo. Một value object có thể được tạo ra để trả lời một truy vấn, truyền đi và quên đi—khác với entity, có vòng đời được quản lý cẩn thận.

</template>
</Parallel>

<Parallel>
<template #en>

VALUE OBJECTS are immutable, which implies that, apart from initializers called only during creation, all their operations are functions. VALUE OBJECTS, like functions, are safer to use and easier to test. An operation that mixes logic or calculations with state change should be refactored into two separate operations (Fowler 1999, p. 279). But by definition, this segregation of side effects into simple command methods only applies to ENTITIES. After completing the refactoring to separate modification from querying, consider a second refactoring to move the responsibility for the complex calculations into a VALUE OBJECT. The side effect often can be completely eliminated by deriving a VALUE OBJECT instead of changing existing state, or by moving the entire responsibility into a VALUE OBJECT.

</template>
<template #vi>

VALUE OBJECT là bất biến, kéo theo rằng — trừ các initializer chỉ được gọi lúc tạo — mọi thao tác của chúng đều là hàm. VALUE OBJECT, giống như hàm, an toàn hơn khi dùng và dễ kiểm thử hơn. Một thao tác trộn logic hay phép tính với thay đổi trạng thái nên được tái cấu trúc thành hai thao tác riêng (Fowler 1999, tr. 279). Nhưng theo định nghĩa, sự phân tách side effect vào các method lệnh đơn giản chỉ áp dụng cho ENTITY. Sau khi hoàn tất việc tách sửa đổi khỏi truy vấn, hãy cân nhắc một lần tái cấu trúc thứ hai để chuyển trách nhiệm các phép tính phức tạp vào một VALUE OBJECT. Side effect thường có thể bị triệt tiêu hoàn toàn bằng cách suy sinh một VALUE OBJECT thay vì thay đổi trạng thái sẵn có, hoặc bằng cách chuyển hẳn trách nhiệm vào một VALUE OBJECT.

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

Place as much of the logic of the program as possible into functions, operations that return results with no observable side effects. Strictly segregate commands (methods that result in modifications to observable state) into very simple operations that do not return domain information. Further control side effects by moving complex logic into VALUE OBJECTS when a concept fitting the responsibility presents itself.

</template>
<template #vi>

Đặt càng nhiều logic của chương trình càng tốt vào các hàm — thao tác trả về kết quả mà không kèm side effect quan sát được. Tách nghiêm ngặt các lệnh (method gây sửa đổi trạng thái quan sát được) vào những thao tác rất đơn giản, không trả về thông tin domain. Kiểm soát thêm side effect bằng cách chuyển logic phức tạp vào VALUE OBJECT khi một khái niệm khớp với trách nhiệm ấy xuất hiện.

</template>
</Parallel>

<Parallel>
<template #en>

SIDE-EFFECT-FREE FUNCTIONS, especially in immutable VALUE OBJECTS, allow safe combination of operations. When a FUNCTION is presented through an INTENTION-REVEALING INTERFACE, a developer can use it without understanding the detail of its implementation.

</template>
<template #vi>

SIDE-EFFECT-FREE FUNCTION, nhất là trong các VALUE OBJECT bất biến, cho phép kết hợp thao tác một cách an toàn. Khi một FUNCTION được trình bày qua một INTENTION-REVEALING INTERFACE, developer dùng được nó mà không cần hiểu chi tiết cài đặt.

</template>
</Parallel>

<Parallel>
<template #en>

**Figure 10.4**

</template>
<template #vi>

**Hình 10.4**

</template>
</Parallel>

<BiHeading anchor="side-effect-free-functions-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="side-effect-free-functions-s2" en="Refactoring the Paint-Mixing Application Again" vi="Tái cấu trúc tiếp ứng dụng pha sơn" />

<Parallel>
<template #en>

A program for paint stores can show a customer the result of mixing standard paints. Picking up where we left off in the last example, here is the single domain class.

</template>
<template #vi>

Một chương trình cho các cửa hàng sơn có thể cho khách hàng xem kết quả pha các loại sơn chuẩn. Tiếp tục đúng chỗ ta dừng ở ví dụ trước, đây là lớp domain duy nhất.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="10.5">Figure 10.5</FigRef> The side effects of the mixIn() method

</template>
<template #vi>

<FigRef figs="10.5">Hình 10.5</FigRef> Các side effect của method mixIn()

</template>
</Parallel>

<figure id="fig-10-5" data-figs="10.5">
  <img src="/figs/ch10/fig-10-5.png" alt="Fig. 10.5" />
  <figcaption><strong>Fig. 10.5</strong> The side effects of the mixIn() method<br><strong>Hình 10.5</strong> Các side effect của method mixIn()</figcaption>
</figure>

<Parallel>
<template #en>

A lot is happening in the mixIn() method, but this design does follow the rule of separating modification from querying. One concern, which we'll take up later, is that the volume of the paint 2 object, the argument of the mixIn() method, has been left in limbo. Paint 2's volume is unchanged by the operation, which doesn't seem quite logical in the context of this conceptual model. This was not a problem for the original developers because, as near as we can tell, they had no interest in the paint 2 object after the operation, but it is hard to anticipate the consequences of side effects or their absence. We'll return to this question soon in the discussion of ASSERTIONS. For now, let's look at color.

</template>
<template #vi>

Method mixIn() làm nhiều việc, nhưng thiết kế này có tuân theo quy tắc tách sửa đổi khỏi truy vấn. Một điều ta sẽ bàn sau: thể tích của object paint 2 — tham số của mixIn() — bị bỏ bê. Thể tích của paint 2 không đổi sau thao tác, điều nghe không hoàn toàn hợp lý trong bối cảnh của model khái niệm này. Với các developer gốc, đó không phải vấn đề, vì như ta đoán được, họ chẳng quan tâm tới object paint 2 sau thao tác; nhưng khó lường trước hệ quả của việc có hoặc không có side effect. Ta sẽ quay lại câu hỏi này ngay trong phần bàn về ASSERTION. Bây giờ, hãy nhìn vào màu.

</template>
</Parallel>

<Parallel>
<template #en>

Color is an important concept in this domain. Let's try the experiment of making it an explicit object. What should it be called? "Color" comes to mind first, but earlier knowledge crunching had already yielded the important insight that color mixing is different for paint than it is for the more familiar RGB light display. The name needs to reflect this.

</template>
<template #vi>

Màu là một khái niệm quan trọng trong domain này. Hãy thử thí nghiệm biến nó thành một object tường minh. Nó nên gọi là gì? "Color" nảy ra trước tiên, nhưng đợt chắt lọc tri thức trước đó đã cho nhận định quan trọng: trộn màu với sơn khác với trộn màu trên màn hiển thị RGB quen thuộc hơn. Cái tên cần phản ánh điều đó.

</template>
</Parallel>

<figure id="fig-10-6" data-figs="10.6">
  <img src="/figs/ch10/fig-10-6.png" alt="Fig. 10.6" />
  <figcaption><strong>Fig. 10.6</strong> <br><strong>Hình 10.6</strong> </figcaption>
</figure>

<Parallel>
<template #en>

Factoring out Pigment Color does communicate more than the earlier version, but the computation is the same, still in the mixIn() method. When we moved out the color data, we should have taken related behavior with it. Before we do, note that Pigment Color is a VALUE OBJECT. Therefore, it should be treated as immutable. When we mixed paint, the Paint object itself was changed. It was an ENTITY with an ongoing life story. In contrast, a Pigment Color representing a particular shade of yellow is always exactly that. Instead, mixing will result in a new Pigment Color object representing the new color.

</template>
<template #vi>

Việc tách Pigment Color ra truyền đạt nhiều hơn bản trước, nhưng phép tính vẫn thế, vẫn nằm trong method mixIn(). Khi ta kéo dữ liệu màu ra, lẽ ra phải kéo theo cả hành vi liên quan. Trước khi làm, hãy để ý Pigment Color là một VALUE OBJECT. Do đó nó phải được xử lý như bất biến. Khi ta trộn sơn, chính object Paint bị thay đổi; nó là một ENTITY với một câu chuyện đời đang diễn ra. Ngược lại, một Pigment Color đại diện một sắc vàng cụ thể thì mãi mãi đúng là thế. Thay vào đó, việc trộn sẽ cho ra một object Pigment Color mới đại diện màu mới.

</template>
</Parallel>

<figure id="fig-10-7" data-figs="10.7">
  <img src="/figs/ch10/fig-10-7.png" alt="Fig. 10.7" />
  <figcaption><strong>Fig. 10.7</strong> <br><strong>Hình 10.7</strong> </figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="10.8">Figure 10.8</FigRef>

</template>
<template #vi>

<FigRef figs="10.8">Hình 10.8</FigRef>

</template>
</Parallel>

<figure id="fig-10-8" data-figs="10.8">
  <img src="/figs/ch10/fig-10-8.png" alt="Fig. 10.8" />
  <figcaption><strong>Fig. 10.8</strong> <br><strong>Hình 10.8</strong> </figcaption>
</figure>

<Parallel>
<template #en>

Now the modification code in Paint is as simple as possible. The new Pigment Color class captures knowledge and communicates it explicitly, and it provides a SIDE-EFFECT-FREE FUNCTION whose result is easy to understand, easy to test, and safe to use or combine with other operations. Because it is so safe, the complex logic of color mixing is truly encapsulated. Developers using this class don't have to understand the implementation.

</template>
<template #vi>

Giờ code sửa đổi trong Paint đơn giản đến mức tối đa. Class Pigment Color mới nắm giữ tri thức và truyền đạt nó một cách tường minh, đồng thời cung cấp một SIDE-EFFECT-FREE FUNCTION có kết quả dễ hiểu, dễ kiểm thử, và an toàn khi dùng hay kết hợp với thao tác khác. Vì an toàn đến thế, logic phức tạp của việc trộn màu mới thực sự được đóng gói. Developer dùng class này không phải hiểu cách cài đặt.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-046.png" alt="illustration" />

