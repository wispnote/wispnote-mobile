import UIKit
import UniformTypeIdentifiers

final class ShareViewController: UIViewController {
  private var hasHandledShare = false

  override func viewDidAppear(_ animated: Bool) {
    super.viewDidAppear(animated)

    guard !hasHandledShare else {
      return
    }

    hasHandledShare = true

    Task {
      await handleShare()
    }
  }

  private func handleShare() async {
    guard let url = await makeDeepLink() else {
      finish()
      return
    }

    openHostApp(url)
  }

  private func makeDeepLink() async -> URL? {
    var parts: [String] = []
    var subject: String?

    for case let item as NSExtensionItem in extensionContext?.inputItems ?? [] {
      subject = subject ?? item.attributedTitle?.string ?? item.attributedContentText?.string

      for provider in item.attachments ?? [] {
        if let part = await readText(from: provider), !parts.contains(part) {
          parts.append(part)
        }
      }
    }

    let text = (parts.isEmpty ? subject ?? "" : parts.joined(separator: "\n"))
      .trimmingCharacters(in: .whitespacesAndNewlines)

    guard !text.isEmpty else {
      return nil
    }

    var components = URLComponents()
    components.scheme = "wispnote"
    components.host = "share"
    components.queryItems = [URLQueryItem(name: "text", value: text)]

    if let subject, !subject.isEmpty {
      components.queryItems?.append(URLQueryItem(name: "subject", value: subject))
    }

    components.percentEncodedQuery = components.percentEncodedQuery?
      .replacingOccurrences(of: "+", with: "%2B")

    return components.url
  }

  private func readText(from provider: NSItemProvider) async -> String? {
    if provider.hasItemConformingToTypeIdentifier(UTType.url.identifier) {
      let item = try? await provider.loadItem(forTypeIdentifier: UTType.url.identifier)

      if let url = item as? URL {
        return url.isFileURL ? nil : url.absoluteString
      }

      return item as? String
    }

    if provider.hasItemConformingToTypeIdentifier(UTType.plainText.identifier) {
      let item = try? await provider.loadItem(forTypeIdentifier: UTType.plainText.identifier)

      return item as? String
    }

    return nil
  }

  private func openHostApp(_ url: URL) {
    var responder: UIResponder? = self

    while let current = responder {
      if let application = current as? UIApplication {
        application.open(url, options: [:]) { [weak self] _ in
          self?.finish()
        }
        return
      }

      responder = current.next
    }

    finish()
  }

  private func finish() {
    extensionContext?.completeRequest(returningItems: nil)
  }
}
