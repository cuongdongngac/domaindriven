---
title: "Letting the Bones Show: Why Models Matter to Users"
description: "Để lộ bộ xương: vì sao mô hình quan trọng với người dùng"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Paradigm mô hình hóa và hỗ trợ công cụ</span><span class=\"nav-en\">Modeling Paradigms and Tool Support</span></span>"
  link: "/ch03/modeling-paradigms-and-tool-support"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Người mô hình hóa trực tiếp (hands-on modelers)</span><span class=\"nav-en\">HANDS-ON MODELERS</span></span>"
  link: "/ch03/hands-on-modelers"
---

<BiHeading anchor="letting-the-bones-show-why-models-matter-to-users" en="Letting the Bones Show: Why Models Matter to Users" vi="Để lộ bộ xương: vì sao mô hình quan trọng với người dùng" />

<Parallel>
<template #en>

In theory, perhaps, you could present a user with any view of a system, regardless of what lies beneath. But in practice, a mismatch causes confusion at best-bugs at worst. Consider a very simple example of how users are misled by superimposed models of bookmarks for Web sites in current releases of Microsoft Internet Explorer. 1

</template>
<template #vi>

Về mặt lý thuyết, có lẽ bạn có thể trình bày cho người dùng bất kỳ giao diện nào của hệ thống, bất kể bên dưới là gì. Nhưng trong thực tế, sự không khớp gây ra nhầm lẫn ở mức nhẹ nhất — và sinh ra lỗi ở mức tệ nhất. Hãy xem một ví dụ rất đơn giản về cách người dùng bị đánh lừa bởi các model chồng lên nhau của tính năng đánh dấu trang web trong các phiên bản Microsoft Internet Explorer lúc bấy giờ.<sup>1</sup>

</template>
</Parallel>

<Parallel>
<template #en>

1. Brian Marick mentioned this example to me.

</template>
<template #vi>

1. Brian Marick đã nhắc đến ví dụ này với tôi.

</template>
</Parallel>

<Parallel>
<template #en>

A user of Internet Explorer thinks of "Favorites" as a list of names of Web sites that persist from session to session. But the implementation treats a Favorite as a file containing a URL, and whose filename is put in the Favorites list. That's a problem if the Web page title contains characters that are illegal in Windows filenames. Suppose a user tries to store a Favorite and types the following name for it: "Laziness: The Secret to Happiness". An error message will say: "A filename cannot contain any of the following characters: \ / : * ? " &lt; &gt; | ". What filename? On the other hand, if the Web page title already contains an illegal character, Internet Explorer will just quietly strip it out. The loss of data may be benign in this case, but not what the user would have expected. Quietly changing data is completely unacceptable in most applications.

</template>
<template #vi>

Người dùng Internet Explorer nghĩ về "Favorites" như một danh sách tên các trang web tồn tại từ phiên này sang phiên khác. Nhưng cài đặt bên dưới lại xử lý một Favorite như một file chứa URL, và tên file đó được đưa vào danh sách Favorites. Đây là vấn đề nếu tiêu đề trang web chứa các ký tự không hợp lệ trong tên file Windows. Giả sử người dùng cố lưu một Favorite và đặt tên: "Laziness: The Secret to Happiness". Một thông báo lỗi sẽ hiện ra: "A filename cannot contain any of the following characters: \ / : * ? " &lt; &gt; |". Tên file nào? Mặt khác, nếu tiêu đề trang web đã chứa ký tự không hợp lệ, Internet Explorer sẽ lặng lẽ xóa nó đi. Việc mất dữ liệu có thể không nguy hiểm trong trường hợp này, nhưng không phải điều người dùng mong đợi. Thay đổi dữ liệu ngầm là hoàn toàn không thể chấp nhận trong hầu hết các ứng dụng.

</template>
</Parallel>

<Parallel>
<template #en>

MODEL-DRIVEN DESIGN calls for working with only one model (within any single context, as will be discussed in Chapter 14). Most of the advice and examples go to the problems of having separate analysis models and design models, but here we have a problem arising from a different pair of models: the user model and the design/implementation model.

</template>
<template #vi>

Thiết kế hướng mô hình đòi hỏi chỉ làm việc với một model duy nhất (trong bất kỳ bối cảnh đơn lẻ nào, như sẽ được thảo luận trong Chương 14). Hầu hết lời khuyên và ví dụ đề cập đến vấn đề có các analysis model và design model tách biệt, nhưng ở đây ta gặp vấn đề xuất phát từ một cặp model khác: model của người dùng và model thiết kế/cài đặt.

</template>
</Parallel>

<Parallel>
<template #en>

Of course, an unadorned view of the domain model would definitely not be convenient for the user in most cases. But trying to create in the UI an illusion of a model other than the domain model will cause confusion unless the illusion is perfect. If Web Favorites are actually just a collection of shortcut files, then expose this fact to the user and eliminate the confusing alternative model. Not only will the feature be less confusing, but the user can then leverage what he knows about the file system to deal with Web Favorites. He can reorganize them with the File Explorer, for example, rather than use awkward tools built into the Web browser. Informed users would be more able to exploit the flexibility of storing Web shortcuts anywhere in the file system. Just by removing the misleading extra model, the power of the application would increase and become clearer. Why make the user learn a new model when the programmers felt the old model was good enough?

</template>
<template #vi>

Tất nhiên, một giao diện không tô vẽ của domain model thường sẽ không tiện lợi cho người dùng. Nhưng cố tạo ra trong UI ảo giác về một model khác với domain model sẽ gây nhầm lẫn trừ khi ảo giác đó hoàn hảo. Nếu Web Favorites thực ra chỉ là một tập hợp các file shortcut, hãy để lộ thực tế đó cho người dùng và loại bỏ model thay thế gây nhầm lẫn. Không những tính năng sẽ bớt khó hiểu, người dùng còn có thể tận dụng những gì họ biết về file system để quản lý Web Favorites. Chẳng hạn, họ có thể tổ chức lại chúng bằng File Explorer thay vì dùng các công cụ vụng về tích hợp sẵn trong trình duyệt. Người dùng am hiểu sẽ có thể khai thác tốt hơn sự linh hoạt của việc lưu trữ Web shortcut ở bất kỳ đâu trong file system. Chỉ bằng cách loại bỏ model phụ gây hiểu lầm, sức mạnh của ứng dụng sẽ tăng lên và rõ ràng hơn. Tại sao bắt người dùng học một model mới khi chính các lập trình viên cho rằng model cũ là đủ tốt?

</template>
</Parallel>

<Parallel>
<template #en>

Alternatively, store the Favorites in a different way, say in a data file, so that they can be subject to their own rules. Those rules would presumably be the naming rules that apply to Web pages. That would again provide a single model. This one tells the user that everything he knows about naming Web sites applies to Favorites.

</template>
<template #vi>

Ngoài ra, hãy lưu Favorites theo cách khác — chẳng hạn trong một file dữ liệu — để chúng có thể tuân theo các quy tắc riêng. Những quy tắc đó chắc hẳn sẽ là các quy tắc đặt tên áp dụng cho trang web. Điều đó lại tạo ra một model duy nhất. Model này nói với người dùng rằng mọi thứ họ biết về đặt tên trang web đều áp dụng cho Favorites.

</template>
</Parallel>

<Parallel>
<template #en>

When a design is based on a model that reflects the basic concerns of the users and domain experts, the bones of the design can be revealed to the user to a greater extent than with other design approaches. Revealing the model gives the user more access to the potential of the software and yields consistent, predictable behavior.

</template>
<template #vi>

Khi thiết kế dựa trên một model phản ánh các mối quan tâm cơ bản của người dùng và chuyên gia domain, bộ xương của thiết kế có thể được để lộ cho người dùng ở mức độ cao hơn so với các cách tiếp cận thiết kế khác. Để lộ model giúp người dùng tiếp cận nhiều hơn với tiềm năng của phần mềm và tạo ra hành vi nhất quán, có thể dự đoán được.

</template>
</Parallel>
