import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

// Register fonts
Font.register({
  family: 'Oswald',
  src: 'https://fonts.gstatic.com/s/oswald/v13/Y_TKV6o8WovbUd3m_X9aAA.ttf'
});
Font.register({
    family: 'Lato',
    src: 'https://fonts.gstatic.com/s/lato/v11/MDadn8DQ_3oT6kvnUq_2r_esZW2xOQ-xsNqO47m55DA.ttf'
});


const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Lato'
  },
  coverPage: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  coverTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    fontFamily: 'Oswald',
    marginBottom: 20,
  },
  coverAuthor: {
    fontSize: 24,
  },
  chapterTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Oswald',
    marginBottom: 20,
    borderBottom: '2px solid #000',
    paddingBottom: 5,
  },
  chapterContent: {
    fontSize: 12,
    lineHeight: 1.5,
  },
  pageNumber: {
    position: 'absolute',
    fontSize: 10,
    bottom: 30,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: 'grey',
  },
});

interface Chapter {
  title: string;
  content: string;
}

interface EbookDocumentProps {
  title: string;
  author: string;
  chapters: Chapter[];
}

export default function EbookDocument({ title, author, chapters }: EbookDocumentProps) {
  return (
    <Document>
      {/* Cover Page */}
      <Page size="A4" style={styles.page}>
        <View style={styles.coverPage}>
          <Text style={styles.coverTitle}>{title}</Text>
          <Text style={styles.coverAuthor}>{author}</Text>
        </View>
      </Page>

      {/* Chapters */}
      {chapters.map((chapter, index) => (
        <Page key={index} size="A4" style={styles.page}>
          <Text style={styles.chapterTitle}>{chapter.title}</Text>
          <Text style={styles.chapterContent}>{chapter.content}</Text>
          <Text style={styles.pageNumber} render={({ pageNumber }) => (
            `${pageNumber - 1}`
          )} fixed />
        </Page>
      ))}
    </Document>
  );
}
